import React, { useState, useContext } from "react";
import axios from "axios";

import { GeneralContext } from "./GeneralContext";

import { Tooltip } from "@mui/material";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import { watchlist } from "../data/data";
import { DoughnutChart } from "./DoughnoutChart";

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {
  const generalContext = useContext(GeneralContext);
  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  // export const data = {
  //   labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  // datasets: [
  //   {
  //     label: "# of Votes",
  //     data: [12, 19, 3, 5, 2, 3],
  //     backgroundColor: [
  //       "rgba(255, 99, 132, 0.2)",
  //       "rgba(54, 162, 235, 0.2)",
  //       "rgba(255, 206, 86, 0.2)",
  //       "rgba(75, 192, 192, 0.2)",
  //       "rgba(153, 102, 255, 0.2)",
  //       "rgba(255, 159, 64, 0.2)",
  //     ],
  //     borderColor: [
  //       "rgba(255, 99, 132, 1)",
  //       "rgba(54, 162, 235, 1)",
  //       "rgba(255, 206, 86, 1)",
  //       "rgba(75, 192, 192, 1)",
  //       "rgba(153, 102, 255, 1)",
  //       "rgba(255, 159, 64, 1)",
  //     ],
  //     borderWidth: 1,
  //   },
  // ],
  // };

  return (
    <>
      <div className="watchlist-container">
        <div className="search-container">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
            className="search"
          />
          <span className="counts"> {watchlist.length} / 50</span>
        </div>

        <ul className="list">
          {watchlist.map((stock, index) => (
            <WatchListItem stock={stock} key={index} />
          ))}
        </ul>

        <DoughnutChart data={data} />
      </div>
      {generalContext.isBuyWindowOpen && <BuyWindow />}
    </>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  const handleMouseEnter = (e) => {
    setShowWatchlistActions(true);
  };

  const handleMouseLeave = (e) => {
    setShowWatchlistActions(false);
  };

  return (
    <li onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div className="item">
        <p className={stock.isDown ? "down" : "up"}>{stock.name}</p>
        <div className="itemInfo">
          <span className="percent">{stock.percent}</span>
          {stock.isDown ? (
            <KeyboardArrowDown className="down" />
          ) : (
            <KeyboardArrowUp className="down" />
          )}
          <span className="price">{stock.price}</span>
        </div>
      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);
  const [activePanel, setActivePanel] = useState(null);
  const stock = watchlist.find((item) => item.name === uid);

  return (
    <>
      <span className="actions">
        <span>
          <Tooltip title="Buy (B)" placement="top" arrow>
            <button className="buy" onClick={() => generalContext.openBuyWindow(uid)}>Buy</button>
          </Tooltip>
          <Tooltip title="Sell (S)" placement="top" arrow>
            <button className="sell" onClick={() => setActivePanel("sell")}>Sell</button>
          </Tooltip>
          <Tooltip title="Analytics (A)" placement="top" arrow>
            <button className="action" onClick={() => setActivePanel("analytics")}>
              <BarChartOutlined className="icon" />
            </button>
          </Tooltip>
          <Tooltip title="More" placement="top" arrow>
            <button className="action" onClick={() => setActivePanel("more")}>
              <MoreHoriz className="icon" />
            </button>
          </Tooltip>
        </span>
      </span>

      {activePanel === "sell" && (
        <OrderPanel stock={stock} mode="SELL" onClose={() => setActivePanel(null)} />
      )}
      {activePanel === "analytics" && (
        <ActionPanel title={`${uid} Analytics`} onClose={() => setActivePanel(null)}>
          <p><strong>Current price:</strong> ₹{stock?.price}</p>
          <p><strong>Day change:</strong> {stock?.percent}</p>
          <p><strong>Trend:</strong> {stock?.isDown ? "Down" : "Up"}</p>
        </ActionPanel>
      )}
      {activePanel === "more" && (
        <ActionPanel title={`${uid} Options`} onClose={() => setActivePanel(null)}>
          <button className="panel-option" onClick={() => setActivePanel("analytics")}>View analytics</button>
          <button className="panel-option" onClick={() => setActivePanel("sell")}>Create sell order</button>
        </ActionPanel>
      )}
    </>
  );
};

const ActionPanel = ({ title, onClose, children }) => (
  <div className="buy-window-overlay">
    <div className="buy-window">
      <h3>{title}</h3>
      <div className="panel-content">{children}</div>
      <div className="buy-window-actions">
        <button type="button" className="cancel-order" onClick={onClose}>Close</button>
      </div>
    </div>
  </div>
);

const OrderPanel = ({ stock, mode, onClose }) => {
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(stock?.price || 0);
  const [saving, setSaving] = useState(false);

  return (
    <div className="buy-window-overlay">
      <form
        className="buy-window"
        onSubmit={async (event) => {
          event.preventDefault();
          setSaving(true);
          try {
            await axios.post("http://localhost:3002/newOrder", {
              name: stock.name,
              qty: Number(qty),
              price: Number(price),
              mode,
            });
            onClose();
          } catch (error) {
            alert("Could not place sell order. Make sure the backend is running.");
          } finally {
            setSaving(false);
          }
        }}
      >
        <h3>{mode === "SELL" ? "Sell" : "Buy"} {stock.name}</h3>
        <label>
          Quantity
          <input type="number" min="1" value={qty} onChange={(event) => setQty(event.target.value)} required />
        </label>
        <label>
          Price
          <input type="number" min="0" step="0.01" value={price} onChange={(event) => setPrice(event.target.value)} required />
        </label>
        <div className="buy-window-actions">
          <button type="button" className="cancel-order" onClick={onClose}>Cancel</button>
          <button type="submit" className={mode === "SELL" ? "sell" : "buy"} disabled={saving}>
            {saving ? "Placing..." : `Place ${mode} Order`}
          </button>
        </div>
      </form>
    </div>
  );
};

const BuyWindow = () => {
  const generalContext = useContext(GeneralContext);
  const stock = watchlist.find((item) => item.name === generalContext.selectedStock);
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(stock?.price || 0);
  const [saving, setSaving] = useState(false);

  const submitOrder = async (event) => {
    event.preventDefault();
    setSaving(true);

    try {
      await axios.post("http://localhost:3002/newOrder", {
        name: generalContext.selectedStock,
        qty: Number(qty),
        price: Number(price),
        mode: "BUY",
      });
      generalContext.closeBuyWindow();
    } catch (error) {
      alert("Could not place order. Make sure the backend is running.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="buy-window-overlay">
      <form className="buy-window" onSubmit={submitOrder}>
        <h3>Buy {generalContext.selectedStock}</h3>
        <label>
          Quantity
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(event) => setQty(event.target.value)}
            required
          />
        </label>
        <label>
          Price
          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            required
          />
        </label>
        <div className="buy-window-actions">
          <button type="button" className="cancel-order" onClick={generalContext.closeBuyWindow}>
            Cancel
          </button>
          <button type="submit" className="buy" disabled={saving}>
            {saving ? "Placing..." : "Place Buy Order"}
          </button>
        </div>
      </form>
    </div>
  );
};
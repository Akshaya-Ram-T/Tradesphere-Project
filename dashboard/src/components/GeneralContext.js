import React, { useState } from "react";

export const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
  isBuyWindowOpen: false,
  selectedStock: "",
});

export const GeneralContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState("");

  const openBuyWindow = (stockName) => {
    setSelectedStock(stockName);
    setIsBuyWindowOpen(true);
  };

  const closeBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStock("");
  };

  return (
    <GeneralContext.Provider
      value={{ isBuyWindowOpen, selectedStock, openBuyWindow, closeBuyWindow }}
    >
      {children}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
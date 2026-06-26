import { createContext } from "react";

export const CurrencyContext = createContext({
  currency: "usd",      // default currency
  setCurrency: () => {}, // placeholder function
});

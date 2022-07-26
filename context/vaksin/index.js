import { createContext, useContext } from "react";

export const VaksinContext = createContext({ vaksin: [], setVaksin: () => {} });

export const useVaksin = () => useContext(VaksinContext);

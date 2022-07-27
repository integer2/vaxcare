import { createContext, useContext } from "react";

export const VaksinContext = createContext({
  vaksin: [],
  setVaksin: () => {},
  showTambahVaksin: false,
  setShowTambahVaksin: () => {},
  showEditVaksin: false,
  setShowEditVaksin: () => {},
  showDeleteVaksin: false,
  setShowDeleteVaksin: () => {},
});

export const VaksinProvider = VaksinContext.Provider;
export const VaksinConsumer = VaksinContext.Consumer;

export const useVaksin = () => useContext(VaksinContext);

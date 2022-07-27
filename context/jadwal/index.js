import { createContext, useContext } from "react";

export const JadwalContext = createContext({
  jadwal: [],
  setJadwal: () => {},
  getJadwal: Promise,
  addJadwal: Promise,
  deleteJadwal: Promise,
  updateJadwal: Promise,
});

export const JadwalProvider = JadwalContext.Provider;
export const JadwalConsumer = JadwalContext.Consumer;

export const useJadwal = () => useContext(JadwalContext);

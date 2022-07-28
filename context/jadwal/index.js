import { createContext, useContext, useEffect, useState } from "react";
import { API } from "../../services/api.service";

export const JadwalContext = createContext({
  jadwal: [],
  setJadwal: () => {},
  addJadwal: Promise,
  deleteJadwal: Promise,
  updateJadwal: Promise,
});

export const JadwalProvider = ({ children }) => {
  const [jadwal, setJadwal] = useState([]);

  const addJadwal = async (newJadwal) => {
    await API().post("/jadwal/create", newJadwal);
    setJadwal([...jadwal, newJadwal]);
  };

  const deleteJadwal = async (currentJadwal) => {
    // To Do
  };

  const updateJadwal = (currentJadwal) => {
    // To Do
  };

  const handleFirstVisit = async () => {
    try {
      const response = await API().post("/jadwal/byadmin");
      const { jadwal } = response.data;
      setJadwal(jadwal);
    } catch (error) {}
  };

  useEffect(() => {
    handleFirstVisit();
  }, []);

  return (
    <JadwalContext.Provider
      value={{ jadwal, setJadwal, addJadwal, updateJadwal, deleteJadwal }}
    >
      {children}
    </JadwalContext.Provider>
  );
};
export const JadwalConsumer = JadwalContext.Consumer;

export const useJadwal = () => useContext(JadwalContext);

import { createContext, useContext, useState } from "react";
import { API } from "../../services/api.service";

export const JadwalContext = createContext({
  jadwal: [],
  setJadwal: () => {},
  addJadwal: Promise,
  deleteJadwal: Promise,
  updateJadwal: Promise,
});

export const JadwalProvider = (props) => {
  const [jadwal, setJadwal] = useState(props.jadwal);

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

  return (
    <JadwalContext.Provider
      value={{ jadwal, setJadwal, addJadwal, updateJadwal, deleteJadwal }}
    >
      {props.children}
    </JadwalContext.Provider>
  );
};
export const JadwalConsumer = JadwalContext.Consumer;

export const useJadwal = () => useContext(JadwalContext);

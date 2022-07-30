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
    const response = await API().post("/jadwal/byadmin");
    const { jadwal } = response.data;
    setJadwal(jadwal);
  };

  const deleteJadwal = async (currentJadwal) => {
    await API().delete(`/jadwal/delete`, {
      data: {
        id_jadwal: currentJadwal.id_jadwal,
      },
    });
    setJadwal(
      jadwal.filter((jadwal) => jadwal.id_jadwal !== currentJadwal.id_jadwal)
    );
  };

  const updateJadwal = (currentJadwal) => {
    API().post("/jadwal/update", currentJadwal);
    setJadwal(
      jadwal.map((jadwal) =>
        jadwal.id_jadwal === currentJadwal.id_jadwal ? currentJadwal : jadwal
      )
    );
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

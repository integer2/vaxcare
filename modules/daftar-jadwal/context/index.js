import { createContext, useContext, useEffect, useState } from "react";
import { useSearchJadwal } from "../../../hooks/jadwal";

import { API } from "../../../services/api.service";

const DaftarJadwal = createContext({
  listJadwal: {},
});

export const DaftarJadwalProvider = ({ children }) => {
  const [listJadwal, setListJadwal] = useState([]);
  const { search } = useSearchJadwal();

  const handleGetJadwalBySearch = async (search) => {
    try {
      const response = await API().post("/jadwal/get/by/lokasi-tanggal", {
        lokasi: search.lokasi.value,
        tanggal: search.tanggal,
      });
      setListJadwal(response.data.jadwal);
    } catch (error) {}
  };

  useEffect(() => {
    handleGetJadwalBySearch(search);
  }, [search]);

  return (
    <DaftarJadwal.Provider value={{ listJadwal }}>
      {children}
    </DaftarJadwal.Provider>
  );
};

export const useDaftarJadwal = () => useContext(DaftarJadwal);

import { useEffect, useState } from "react";
import { API } from "../../services/api.service";

export const useLokasi = () => {
  const [lokasi, setLokasi] = useState([]);

  const handleFetchLokasi = async () => {
    try {
      const response = await API().get("/jadwal/get/lokasi");
      const { lokasi } = response.data;
      setLokasi(lokasi);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleFetchLokasi();
  }, []);

  return { lokasi, setLokasi };
};

export const useSearchJadwal = ({ defaultValue }) => {
  const [search, setSearch] = useState(defaultValue);

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  return { search, setSearch, handleSearch };
};

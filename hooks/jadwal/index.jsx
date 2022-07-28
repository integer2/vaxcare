import { useEffect, useState } from "react";
import { API } from "../../services/api.service";
import { useRouter } from "next/router";
import defaultSearch from "../../data/default-search";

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

export const useSearchJadwal = () => {
  const router = useRouter();
  const searchValue = router.query.search;
  const [search, setSearch] = useState(defaultSearch);

  useEffect(() => {
    if (searchValue) {
      try {
        setSearch(JSON.parse(searchValue));
      } catch (error) {
        router.push("/jadwal");
      }
    }
  }, [router, searchValue]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // passing search to url
    router.push({
      pathname: "/jadwal",
      query: {
        search: JSON.stringify(search),
      },
    });
  };

  const handleChangeLokasi = (e) => {
    const value = e.target.value;
    const label = e.target.options[e.target.selectedIndex].text;
    setSearch({
      ...search,
      lokasi: {
        label,
        value,
      },
    });
  };

  const handleChangeTanggal = (e) => {
    setSearch({
      ...search,
      tanggal: e.target.value,
    });
  };

  return {
    search,
    setSearch,
    handleSearchSubmit,
    handleChangeLokasi,
    handleChangeTanggal,
  };
};

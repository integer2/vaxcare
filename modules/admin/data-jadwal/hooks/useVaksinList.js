import { useEffect, useState } from "react";
import { API } from "../../../../services/api.service";

export const useVaksinList = () => {
  const [vaksinList, setVaksinList] = useState([]);

  const getVaksinList = async () => {
    try {
      const response = await API().post("/vaksin/byadminready");
      const { vaksin } = response.data;
      setVaksinList(vaksin);
    } catch (error) {
      setVaksinList([]);
    }
  };

  useEffect(() => {
    getVaksinList();
  }, []);

  return [vaksinList, setVaksinList];
};

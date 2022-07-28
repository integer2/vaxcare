import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ModalJadwalForm from "../modal-jadwal-form";
import { useJadwal } from "../../../../../context/jadwal";
import { API } from "../../../../../services/api.service";

const TambahJadwal = ({ closeModal }) => {
  const { addJadwal } = useJadwal();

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

  const onSubmit = async (data) => {
    // check if vaksin sisa is greater than kuota
    const { no_batch_vaksin, kuota } = data;
    const vaksin = vaksinList.find(
      (v) => v.no_batch_vaksin === parseInt(no_batch_vaksin)
    );

    if (vaksin.sisa < kuota) {
      toast.error("Kuota tidak mencukupi");
      return;
    }

    try {
      addJadwal({ ...data, Vaksin: { nama: vaksin.nama } });
      toast.success("Staff Medis berhasil ditambahkan");
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <ModalJadwalForm
      closeModal={closeModal}
      onSubmit={onSubmit}
      label={"Tambah Jadwal"}
      vaksinList={vaksinList}
    />
  );
};

export default TambahJadwal;

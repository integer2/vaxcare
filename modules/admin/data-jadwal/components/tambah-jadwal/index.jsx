import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import ModalJadwalForm from "../modal-jadwal-form";
import { useJadwal } from "../../../../../context/jadwal";
import { API } from "../../../../../services/api.service";
import { useVaksinList } from "../../hooks/useVaksinList";

const TambahJadwal = ({ closeModal }) => {
  const { addJadwal } = useJadwal();

  const [vaksinList] = useVaksinList();

  const onSubmit = async (data) => {
    // check if vaksin sisa is greater than kuota
    const { no_batch_vaksin, kuota } = data;
    const vaksin = vaksinList.find(
      (v) => v.no_batch_vaksin === parseInt(no_batch_vaksin)
    );

    if (vaksin.sisa < kuota) {
      toast.error("Stok vaksin tidak mencukupi");
      return;
    }

    try {
      addJadwal({ ...data, vaksin: { nama: vaksin.nama } });
      toast.success("Jadwal berhasil ditambahkan");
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

import React, { useState } from "react";
import ModalJadwalForm from "../modal-jadwal-form";

import { toast } from "react-toastify";
import { useJadwal } from "../../../../../context/jadwal";
import { useVaksinList } from "../../hooks/useVaksinList";

const EditJadwal = ({ dataJadwal, closeModal }) => {
  const { updateJadwal } = useJadwal();

  const [vaksinList] = useVaksinList();
  const onSubmit = async (data) => {
    const { no_batch_vaksin, kuota } = data;
    const vaksin = vaksinList.find(
      (v) => v.no_batch_vaksin === parseInt(no_batch_vaksin)
    );

    if (vaksin.sisa < kuota) {
      if (dataJadwal.no_batch_vaksin !== parseInt(no_batch_vaksin)) {
        return toast.error("Stok vaksin tidak mencukupi");
      } else {
        if (dataJadwal.kuota < kuota) {
          return toast.error("Stok vaksin tidak mencukupi");
        }
      }
    }

    try {
      await updateJadwal(data);
      toast.success("Jadwal berhasil diubah");
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <ModalJadwalForm
      closeModal={closeModal}
      defaultVaksinData={dataJadwal}
      onSubmit={onSubmit}
      vaksinList={vaksinList}
      label="Ubah Jadwal"
    />
  );
};

export default EditJadwal;

import React from "react";
import { useVaksin } from "../../../../../context/vaksin";
import { useAuth } from "../../../../../context/auth";
import { toast } from "react-toastify";
import { API } from "../../../../../services/api.service";
import ModalVaksinForm from "../modal-vaksin-form";

const TambahVaksin = () => {
  const { setShowTambahVaksin, setVaksin } = useVaksin();

  const closeModal = () => {
    setShowTambahVaksin(false);
  };

  const { user } = useAuth();

  const defaultValues = {
    id_administrator: user?.id,
  };

  const onSubmit = async (data) => {
    try {
      await API().post("/vaksin/tambah", data);
      setVaksin((prevValue) => [...prevValue, data]);
      toast.success("Data berhasil ditambahkan");
      closeModal();
    } catch (error) {
      toast.error("Data gagal ditambahakan. No Batch sudah ada.");
    }
  };

  return (
    <ModalVaksinForm
      closeModal={closeModal}
      defaultVaksinData={defaultValues}
      onSubmit={onSubmit}
      label={"Tambah Data Vaksin"}
    />
  );
};

export default TambahVaksin;

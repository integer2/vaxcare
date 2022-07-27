import React from "react";
import { useVaksin } from "../../../../../context/vaksin";
import { API } from "../../../../../services/api.service";
import ModalVaksinForm from "../modal-vaksin-form";

import { toast } from "react-toastify";

const EditVaksin = ({ vaksinData, closeModal }) => {
  const { setVaksin } = useVaksin();

  const onSubmit = async (data) => {
    console.log(data);
    try {
      await API().post("/vaksin/edit", data);
      setVaksin((prevValue) => {
        const newVaksin = prevValue.map((v) => {
          if (v.no_batch_vaksin === data.no_batch_vaksin) {
            return data;
          }
          return v;
        });
        return newVaksin;
      });
      toast.success("Data berhasil diubah");
      closeModal();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <ModalVaksinForm
      closeModal={closeModal}
      defaultVaksinData={vaksinData}
      onSubmit={onSubmit}
      disabled={true}
      label="Ubah Data Vaksin"
    />
  );
};

export default EditVaksin;

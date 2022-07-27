import React from "react";
import ModalVaksinForm from "../modal-vaksin-form";

const EditVaksin = ({ vaksinData, closeModal }) => {
  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <ModalVaksinForm
      closeModal={closeModal}
      defaultVaksinData={vaksinData}
      onSubmit={onSubmit}
      label="Ubah Data Vaksin"
    />
  );
};

export default EditVaksin;

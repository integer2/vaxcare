import React from "react";
import { toast } from "react-toastify";
import ModalStaffMedisForm from "../modal-staff-medis-form";
import { useStaffMedis } from "../../../../../context/staff-medis";

const TambahStaff = ({ closeModal }) => {
  const { addStaffMedis } = useStaffMedis();

  const onSubmit = async (data) => {
    try {
      await addStaffMedis(data);
      toast.success("Staff Medis berhasil ditambahkan");
      closeModal();
    } catch (error) {
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <ModalStaffMedisForm
      closeModal={closeModal}
      onSubmit={onSubmit}
      label={"Tambah Staff Medis"}
    />
  );
};

export default TambahStaff;

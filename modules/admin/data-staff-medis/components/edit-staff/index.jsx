import React from "react";
import ModalStaffMedisForm from "../modal-staff-medis-form";

import { toast } from "react-toastify";
import { useStaffMedis } from "../../../../../context/staff-medis";

const EditStaff = ({ staffData, closeModal }) => {
  const { updateStaffMedis } = useStaffMedis();

  const onSubmit = async (data) => {
    console.log(data);
    try {
      await updateStaffMedis(data);
      toast.success("Staff Medis berhasil diupdate");
      closeModal();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <ModalStaffMedisForm
      closeModal={closeModal}
      defaultVaksinData={staffData}
      onSubmit={onSubmit}
      disabled={true}
      label="Ubah Data Staff Medis"
    />
  );
};

export default EditStaff;

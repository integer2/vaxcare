import { createContext, useContext, useState } from "react";
import { API } from "../../services/api.service";

const StaffMedisContext = createContext({
  staffMedis: [],
  setStaffMedis: () => {},
  addStaffMedis: Promise,
  updateStaffMedis: Promise,
  deleteStaffMedis: Promise,
});

export const StaffMedisProvider = (props) => {
  const [staffMedis, setStaffMedis] = useState(props.staff_medis);

  const addStaffMedis = async (newStaffMedis) => {
    await API().post("/staff-medis/create", newStaffMedis);
    setStaffMedis([...staffMedis, newStaffMedis]);
  };

  const updateStaffMedis = async (currentStaffMedis) => {
    await API().post(`/staff-medis/update`, currentStaffMedis);
    setStaffMedis((prevStaff) => {
      const newStaff = prevStaff.map((staff) => {
        if (staff.id === currentStaffMedis.id) {
          return currentStaffMedis;
        }
        return staff;
      });
      return newStaff;
    });
  };
  const deleteStaffMedis = async (currentStaffMedis) => {
    await API().delete(`/staff-medis/delete`, {
      data: {
        id: currentStaffMedis.id,
      },
    });
    setStaffMedis((prevStaff) => {
      const newStaff = prevStaff.filter(
        (staff) => staff.id !== currentStaffMedis.id
      );
      return newStaff;
    });
  };

  return (
    <StaffMedisContext.Provider
      value={{
        staffMedis,
        setStaffMedis,
        addStaffMedis,
        updateStaffMedis,
        deleteStaffMedis,
      }}
    >
      {props.children}
    </StaffMedisContext.Provider>
  );
};

export const StaffMedisConsumer = StaffMedisContext.Consumer;

export const useStaffMedis = () => useContext(StaffMedisContext);

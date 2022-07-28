import { createContext, useContext, useEffect, useState } from "react";
import { API } from "../../services/api.service";

const StaffMedisContext = createContext({
  staffMedis: [],
  setStaffMedis: () => {},
  addStaffMedis: Promise,
  updateStaffMedis: Promise,
  deleteStaffMedis: Promise,
});

export const StaffMedisProvider = ({ children }) => {
  const [staffMedis, setStaffMedis] = useState([]);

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

  const handleFirstVisit = async () => {
    try {
      const response = await API().post("/staff-medis/");
      const { staff_medis } = response.data;
      setStaffMedis(staff_medis);
    } catch (error) {}
  };
  
  useEffect(() => {
    handleFirstVisit();
  }, []);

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
      {children}
    </StaffMedisContext.Provider>
  );
};

export const StaffMedisConsumer = StaffMedisContext.Consumer;

export const useStaffMedis = () => useContext(StaffMedisContext);

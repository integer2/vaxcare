import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import MenuLayout from "../../modules/layouts/menu-layout";

import { StaffMedisProvider } from "../../context/staff-medis";
import { API } from "../../services/api.service";
import DataStaffMedis from "../../modules/admin/data-staff-medis";

export const getServerSideProps = async (ctx) => {
  try {
    const response = await API(ctx).post("/staff-medis/");
    const { staff_medis } = response.data;
    return {
      props: {
        staff_medis,
      },
    };
  } catch (error) {
    return {
      props: {},
    };
  }
};

const StafMedisPage = ({ staff_medis }) => {
  console.log(staff_medis);
  console.log("Hello World")
  return (
    <MainLayout>
      <MenuLayout>
        <StaffMedisProvider staff_medis={staff_medis}>
          <DataStaffMedis />
        </StaffMedisProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default StafMedisPage;

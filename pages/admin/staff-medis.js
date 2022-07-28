import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import MenuLayout from "../../modules/layouts/menu-layout";

import { StaffMedisProvider } from "../../context/staff-medis";
import { API } from "../../services/api.service";
import DataStaffMedis from "../../modules/admin/data-staff-medis";

const StafMedisPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <StaffMedisProvider>
          <DataStaffMedis />
        </StaffMedisProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default StafMedisPage;

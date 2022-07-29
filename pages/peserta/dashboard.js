import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import MenuSidebar from "../../components/menu-sidebar";
import MenuLayout from "../../modules/layouts/menu-layout";
import DashboardPeserta from "../../modules/peserta/dashboard";

const DashboardPesertaPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <DashboardPeserta />
      </MenuLayout>
    </MainLayout>
  );
};

export default DashboardPesertaPage;

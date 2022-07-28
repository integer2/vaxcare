import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { VaksinasiProvider } from "../../context/vaksinasi";
import DashboardCardCounter from "../../modules/admin/dashboard-card-counter";
import DataVaksinasi from "../../modules/admin/data-vaksinasi";
import MenuLayout from "../../modules/layouts/menu-layout";

const DashboardAdminPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <VaksinasiProvider>
          <DashboardCardCounter />
          <DataVaksinasi />
        </VaksinasiProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default DashboardAdminPage;

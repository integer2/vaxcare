import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import DataVaksin from "../../modules/admin/data-vaksin";
import MenuLayout from "../../modules/layouts/menu-layout";

import { VaksinProvider } from "../../context/vaksin";

const VaksinPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <VaksinProvider>
          <DataVaksin />
        </VaksinProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default VaksinPage;

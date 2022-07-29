import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { TiketProvider } from "../../context/tiket";
import MenuLayout from "../../modules/layouts/menu-layout";
import TiketMenu from "../../modules/peserta/tiket-menu";

const TiketPesertaPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <TiketProvider>
          <TiketMenu />
        </TiketProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default TiketPesertaPage;

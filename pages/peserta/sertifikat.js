import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { SertifikatProvider } from "../../context/sertifikat";
import MenuLayout from "../../modules/layouts/menu-layout";
import Sertifikat from "../../modules/peserta/sertifikat";

const SertifikatPesertaPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <SertifikatProvider>
          <Sertifikat />
        </SertifikatProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default SertifikatPesertaPage;

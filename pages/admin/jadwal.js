import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { JadwalProvider } from "../../context/jadwal";
import DataJadwal from "../../modules/admin/data-jadwal";
import MenuLayout from "../../modules/layouts/menu-layout";

const JadwalPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <JadwalProvider>
          <DataJadwal />
        </JadwalProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default JadwalPage;

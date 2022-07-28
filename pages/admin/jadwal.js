import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import { JadwalProvider } from "../../context/jadwal";
import DataJadwal from "../../modules/admin/data-jadwal";
import MenuLayout from "../../modules/layouts/menu-layout";

import { API } from "../../services/api.service";

export const getServerSideProps = async (ctx) => {
  try {
    const response = await API(ctx).post("/jadwal/byadmin");
    const { jadwal } = response.data;
    return {
      props: { jadwal: jadwal },
    };
  } catch (error) {
    console.log(error.response.data);
    return {
      props: { jadwal: [] },
    };
  }
};

const JadwalPage = (props) => {
  return (
    <MainLayout>
      <MenuLayout>
        <JadwalProvider jadwal={props.jadwal}>
          <DataJadwal />
        </JadwalProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default JadwalPage;

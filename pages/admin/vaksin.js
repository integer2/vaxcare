import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import DataVaksin from "../../modules/admin/data-vaksin";
import MenuLayout from "../../modules/layouts/menu-layout";

import { VaksinProvider } from "../../context/vaksin";
import { API } from "../../services/api.service";

export async function getServerSideProps(ctx) {
  try {
    const response = await API(ctx).post("/vaksin/byAdminId");
    const { vaksin } = response.data;
    return {
      props: {
        vaksin: vaksin,
      },
    };
  } catch (error) {
    return {
      props: {
        vaksin: [],
      },
    };
  }
}

const VaksinPage = (props) => {
  const [vaksin, setVaksin] = React.useState(props.vaksin);
  const [showTambahVaksin, setShowTambahVaksin] = React.useState(false);
  const [showEditVaksin, setShowEditVaksin] = React.useState(false);
  const [showDeleteVaksin, setShowDeleteVaksin] = React.useState(false);

  return (
    <MainLayout>
      <MenuLayout>
        <VaksinProvider
          value={{
            vaksin: vaksin,
            setVaksin: setVaksin,
            showTambahVaksin: showTambahVaksin,
            setShowTambahVaksin: setShowTambahVaksin,
            showEditVaksin: showEditVaksin,
            setShowEditVaksin: setShowEditVaksin,
            showDeleteVaksin: showDeleteVaksin,
            setShowDeleteVaksin: setShowDeleteVaksin,
          }}
        >
          <DataVaksin />
        </VaksinProvider>
      </MenuLayout>
    </MainLayout>
  );
};

export default VaksinPage;

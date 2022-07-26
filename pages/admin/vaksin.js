import React, { createContext } from "react";
import MainLayout from "../../components/layout/MainLayout";
import DataVaksin from "../../modules/admin/data-vaksin";
import MenuLayout from "../../modules/layouts/menu-layout";

import { VaksinContext } from "../../context/vaksin";

export async function getServerSideProps() {
  return {
    props: {
      vaksin: [
        {
          no_batch_vaksin: 1,
          nama: "Vaksin 1",
          stok: 10,
          id_administrator: 100121213,
        },
      ],
    },
  };
}

const VaksinPage = (props) => {
  const [vaksin, setVaksin] = React.useState(props.vaksin);

  return (
    <MainLayout>
      <MenuLayout>
        <VaksinContext.Provider
          value={{ vaksin: vaksin, setVaksin: setVaksin }}
        >
          <DataVaksin />
        </VaksinContext.Provider>
      </MenuLayout>
    </MainLayout>
  );
};

export default VaksinPage;

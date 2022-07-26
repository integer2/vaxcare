import React from "react";
import CardContainer from "../../../components/card-container";
import { useVaksin } from "../../../context/vaksin";
import DataTableRow from "./components/data-table-row";

import ButtonTambahVaksin from "./components/button/tambah-vaksin";
import FilterLimit from "./components/button/filter-limit";
import TambahVaksin from "./components/tambah-vaksin";

const DataVaksin = () => {
  const { vaksin, setShowTambahVaksin, showTambahVaksin } = useVaksin();

  const handleTambahVaksinOpen = () => {
    setShowTambahVaksin((prevValue) => !prevValue);
  };

  return (
    <>
      {showTambahVaksin && <TambahVaksin />}
      <CardContainer>
        <div className="flex flex-col gap-8">
          <h1 className="text-24px font-medium">Data Vaksin</h1>
          <div>
            <div className="mb-2 flex justify-between p-3">
              <div>
                <FilterLimit />
              </div>
              <div>
                <ButtonTambahVaksin onClick={handleTambahVaksinOpen} />
              </div>
            </div>
            <table className="w-full border-spacing-4 text-14px">
              <thead className=" bg-blue-3 text-white">
                <tr>
                  <th className="py-4">Nama</th>
                  <th className="py-4">No Batch</th>
                  <th className="py-4">Stock</th>
                  <th className="py-4">Edit</th>
                </tr>
              </thead>
              <tbody className="text-center font-medium">
                {vaksin?.map((vaksin, index) => {
                  return <DataTableRow key={index} {...vaksin} />;
                })}
              </tbody>
            </table>
          </div>
        </div>
      </CardContainer>
    </>
  );
};

export default DataVaksin;

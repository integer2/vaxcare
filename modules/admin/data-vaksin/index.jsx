import React, { useEffect } from "react";
import CardContainer from "../../../components/card-container";
import { useVaksin } from "../../../context/vaksin";
import DataTableRow from "./components/data-table-row";

const DataVaksin = () => {

  const { vaksin } = useVaksin();

  return (
    <CardContainer>
      <div className="flex flex-col gap-8">
        <h1 className="text-24px font-medium">Data Vaksin</h1>
        <div>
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
  );
};

export default DataVaksin;

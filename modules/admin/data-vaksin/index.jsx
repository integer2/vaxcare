import React, { useEffect, useMemo } from "react";
import CardContainer from "../../../components/card-container";
import { useVaksin } from "../../../context/vaksin";
import DataTableRow from "./components/data-table-row";

import ButtonTambahVaksin from "./components/button/tambah-vaksin";
import FilterLimit from "./components/button/filter-limit";
import TambahVaksin from "./components/tambah-vaksin";
import Pagination from "../../../components/pagination";

const DataVaksin = () => {
  const { vaksin, setShowTambahVaksin, showTambahVaksin } = useVaksin();

  const handleTambahVaksinOpen = () => {
    setShowTambahVaksin((prevValue) => !prevValue);
  };

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * pageSize;
    const lastPageIndex = firstPageIndex + pageSize;
    return vaksin.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, vaksin, pageSize]);

  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize])

  return (
    <>
      {showTambahVaksin && <TambahVaksin />}
      <CardContainer>
        <div className="flex flex-col gap-8">
          <h1 className="text-24px font-medium">Data Vaksin</h1>
          <div>
            <div className="mb-2 flex justify-between p-3">
              <div>
                <FilterLimit setPageSize={setPageSize} />
              </div>
              <div>
                <ButtonTambahVaksin onClick={handleTambahVaksinOpen} />
              </div>
            </div>
            <table className="table-crud table-fixed w-full border-spacing-4 text-14px">
              <thead className=" bg-blue-3 text-white">
                <tr>
                  <th className="py-4">Nama</th>
                  <th className="py-4">No Batch</th>
                  <th className="py-4">Stock</th>
                  <th className="py-4">Edit</th>
                </tr>
              </thead>
              <tbody className="text-center font-medium">
                {currentTableData?.map((vaksin, index) => {
                  return <DataTableRow key={index} {...vaksin} />;
                })}
              </tbody>
            </table>
            <div className="mt-4">
              <Pagination
                className={"bg-red-1"}
                currentPage={currentPage}
                totalCount={vaksin.length}
                pageSize={pageSize}
                onPageChange={(page) => setCurrentPage(page)}
              />
            </div>
          </div>
        </div>
      </CardContainer>
    </>
  );
};

export default DataVaksin;

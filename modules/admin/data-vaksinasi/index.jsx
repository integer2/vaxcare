import React, { useEffect, useMemo } from "react";
import CardContainer from "../../../components/card-container";
import DataTableRow from "./components/data-table-row";

import FilterLimit from "./components/button/filter-limit";
import Pagination from "../../../components/pagination";
import { useVaksinasi } from "../../../context/vaksinasi";

const DataVaksinasi = () => {
  const { dataVaksinasi } = useVaksinasi();

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * pageSize;
    const lastPageIndex = firstPageIndex + pageSize;
    return dataVaksinasi.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, dataVaksinasi, pageSize]);

  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize]);

  useEffect(() => {});

  return (
    <>
      <CardContainer>
        <div className="flex flex-col gap-8">
          <h1 className="text-24px font-medium">Peserta Vaksinasi</h1>
          <div>
            <div className="mb-2 flex justify-between p-3">
              <div>
                <FilterLimit setPageSize={setPageSize} />
              </div>
            </div>
            <table className="table-crud table-fixed w-full border-spacing-4 text-14px">
              <thead className=" bg-blue-3 text-white">
                <tr>
                  <th className="py-4">Waktu</th>
                  <th className="py-4">Tanggal</th>
                  <th className="py-4">No Tiket</th>
                  <th className="py-4">Nama</th>
                  <th className="py-4">Vaksin Ke</th>
                  <th className="py-4">Status</th>
                </tr>
              </thead>
              <tbody className="text-center font-medium">
                {currentTableData?.map((dataVaksinasi, index) => {
                  return (
                    <DataTableRow key={index} dataVaksinasi={dataVaksinasi} />
                  );
                })}
              </tbody>
            </table>
            <div className="mt-4">
              <Pagination
                className={"bg-red-1"}
                currentPage={currentPage}
                totalCount={dataVaksinasi.length}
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

export default DataVaksinasi;

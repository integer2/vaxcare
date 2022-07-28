import React, { useEffect, useMemo, useState } from "react";
import CardContainer from "../../../components/card-container";
import DataTableRow from "./components/data-table-row";

import ButtonTambahJadwal from "./components/button/tambah-jadwal";
import FilterLimit from "./components/button/filter-limit";
import TambahJadwal from "./components/tambah-jadwal";
import Pagination from "../../../components/pagination";
import { useJadwal } from "../../../context/jadwal";

const DataJadwal = () => {
  const { jadwal } = useJadwal();

  const [showTambahJadwal, setShowTambahJadwal] = useState(false);

  const toggleTambahStaffMedis = () => {
    setShowTambahJadwal(!showTambahJadwal);
  };

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * pageSize;
    const lastPageIndex = firstPageIndex + pageSize;
    return jadwal.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, jadwal, pageSize]);

  useEffect(() => {
    setCurrentPage(1);
  }, [pageSize]);

  return (
    <>
      <CardContainer>
        <div className="flex flex-col gap-8">
          <h1 className="text-24px font-medium">Data Staff Medis</h1>
          <div>
            <div className="mb-2 flex justify-between p-3">
              <div>
                <FilterLimit setPageSize={setPageSize} />
              </div>
              <div>
                <ButtonTambahJadwal onClick={toggleTambahStaffMedis} />
                {showTambahJadwal && (
                  <TambahJadwal
                    closeModal={() => {
                      setShowTambahJadwal(false);
                    }}
                  />
                )}
              </div>
            </div>
            <table className="table-crud table-fixed w-full border-spacing-4 text-14px">
              <thead className=" bg-blue-3 text-white">
                <tr>
                  <th className="py-4">Tanggal</th>
                  <th className="py-4">Jenis Vaksin</th>
                  <th className="py-4">Waktu Mulai</th>
                  <th className="py-4">Waktu Selesai</th>
                  <th className="py-4">Lokasi</th>
                  <th className="py-4">Kuota</th>
                  <th className="py-4">Edit</th>
                </tr>
              </thead>
              <tbody className="text-center font-medium">
                {currentTableData?.map((jadwal, index) => {
                  return <DataTableRow key={index} jadwal={jadwal} />;
                })}
              </tbody>
            </table>
            <div className="mt-4">
              <Pagination
                className={"bg-red-1"}
                currentPage={currentPage}
                totalCount={jadwal.length}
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

export default DataJadwal;

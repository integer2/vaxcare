import React, { useEffect, useMemo, useState } from "react";
import CardContainer from "../../../components/card-container";
import { useVaksin } from "../../../context/vaksin";
import DataTableRow from "./components/data-table-row";

import ButtonTambahStaff from "./components/button/tambah-staff";
import FilterLimit from "./components/button/filter-limit";
import TambahStaff from "./components/tambah-staff";
import Pagination from "../../../components/pagination";
import { useStaffMedis } from "../../../context/staff-medis";

const DataStaffMedis = () => {
  const { staffMedis } = useStaffMedis();

  const [showTambahStaffMedis, setShowTambahStaffMedis] = useState(false);

  const toggleTambahStaffMedis = () => {
    setShowTambahStaffMedis(!showTambahStaffMedis);
  };

  const [currentPage, setCurrentPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(10);

  const currentTableData = useMemo(() => {
    const firstPageIndex = (currentPage - 1) * pageSize;
    const lastPageIndex = firstPageIndex + pageSize;
    return staffMedis.slice(firstPageIndex, lastPageIndex);
  }, [currentPage, staffMedis, pageSize]);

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
                <ButtonTambahStaff onClick={toggleTambahStaffMedis} />
                {showTambahStaffMedis && (
                  <TambahStaff
                    closeModal={() => {
                      setShowTambahStaffMedis(false);
                    }}
                  />
                )}
              </div>
            </div>
            <table className="table-crud table-fixed w-full border-spacing-4 text-14px">
              <thead className=" bg-blue-3 text-white">
                <tr>
                  <th className="py-4">ID Staff Medis</th>
                  <th className="py-4">Nama</th>
                  <th className="py-4">Alamat</th>
                  <th className="py-4">Nomor Telepon</th>
                  <th className="py-4">Edit</th>
                </tr>
              </thead>
              <tbody className="text-center font-medium">
                {currentTableData?.map((staff_medis, index) => {
                  return <DataTableRow key={index} {...staff_medis} />;
                })}
              </tbody>
            </table>
            <div className="mt-4">
              <Pagination
                className={"bg-red-1"}
                currentPage={currentPage}
                totalCount={staffMedis.length}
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

export default DataStaffMedis;

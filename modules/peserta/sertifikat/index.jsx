import React from "react";
import { LoadingDashboard } from "../../../components/loading";
import { useSertifikat } from "../../../context/sertifikat";
import Card from "./components/card";
import Link from "next/link";

const Sertifikat = () => {
  const { dataSertifikat, loading } = useSertifikat();
  console.log(dataSertifikat);

  if (loading) {
    return <LoadingDashboard />;
  }

  if(!dataSertifikat) {
    return <div>Tidak ada data</div>
  }
  // check objetc is empty
  if (Object.keys(dataSertifikat).length === 0) {
    return (
      <div className="text-gray-2 font-medium min-h-[300px] flex flex-col items-center justify-center gap-10">
        <span className="text-2xl ">Belum ada vaksinasi yang dilakukan...</span>
        <Link href={"/jadwal"}>
          <a className="px-6 py-2 bg-blue-3 rounded-md text-white">
            Cari Jadwal Vaksinasi
          </a>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {dataSertifikat.tiket.map((tiket, index) => {
        return <Card data={tiket} key={index} />;
      })}
    </div>
  );
};

export default Sertifikat;

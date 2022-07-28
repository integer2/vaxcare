import React from "react";
import CariJadwal from "../../components/search/CariJadwal";
import JadwalCard from "./components/jadwal-card";

const DaftarJadwal = () => {
  return (
    <div className="container py-10 space-y-10">
      <div>
        <CariJadwal />
      </div>
      <div className="space-y-10">
        <JadwalCard />
        <JadwalCard />
      </div>
    </div>
  );
};

export default DaftarJadwal;

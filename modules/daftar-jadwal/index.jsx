import React from "react";
import CariJadwal from "../../components/search/CariJadwal";
import DaftarContainer from "./components/daftar-container";
import { DaftarJadwalProvider } from "./context";

const DaftarJadwal = () => {
  return (
    <div className="container py-10 space-y-10">
      <div>
        <CariJadwal />
      </div>
      <DaftarJadwalProvider>
        <DaftarContainer />
      </DaftarJadwalProvider>
    </div>
  );
};

export default DaftarJadwal;

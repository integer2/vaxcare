import React, { useEffect, useState } from "react";
import { useAuth } from "../../../context/auth";
import { API } from "../../../services/api.service";
import TiketCard from "./components/tiket-card";
import TiketContainer from "./components/tiket-container";
import Link from "next/link";
import { LoadingDashboard } from "../../../components/loading";

const DashboardPeserta = () => {
  const [lastTiket, setLastTiket] = useState(null);
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const handleFetch = async () => {
    try {
      const response = await API().post("/tiket/peserta/last");
      const { tiket } = response.data;
      setLastTiket(tiket);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    handleFetch();
  }, []);

  if (isLoading) {
    return (
      <TiketContainer>
        <LoadingDashboard />
      </TiketContainer>
    );
  }

  if (!lastTiket) {
    return (
      <TiketContainer>
        <div>
          <div className="text-gray-2 font-medium min-h-[300px] flex flex-col items-center justify-center gap-10">
            <span className="text-2xl ">Belum ada pendaftaran...</span>
            <Link href={"/jadwal"}>
              <a className="px-6 py-2 bg-blue-3 rounded-md text-white">
                Cari Jadwal
              </a>
            </Link>
          </div>
        </div>
      </TiketContainer>
    );
  }

  return (
    <TiketContainer>
      <TiketCard dataTiket={lastTiket} user={user} />
    </TiketContainer>
  );
};

export default DashboardPeserta;

import React from "react";
import { toast } from "react-toastify";
import { useAuth } from "../../../../context/auth";
import FiksasiVaksinasi from "../fiksasi";

import { useRouter } from "next/router";

const PilihJadwal = ({ jadwal }) => {
  const [showFiksasi, setShowFiksasi] = React.useState(false);
  const { isAuthenticated, user } = useAuth();

  const router = useRouter();

  const handlePilihJadwal = () => {
    if (!isAuthenticated) {
      // toast.info("Anda Harus Melakukan Login Terlebih Dahulu");
      toast.info("Anda Harus Masuk Sebagai Peserta Terlebih Dahulu.", {
        onClick: () => {
          router.push("/auth/peserta/masuk");
        },
      });
    } else setShowFiksasi(true);
  };

  const handleBatal = () => {
    setShowFiksasi(false);
  };

  return (
    <>
      <button
        onClick={handlePilihJadwal}
        className="py-2 px-6 bg-multiplayer-orange text-white font-medium rounded-md"
      >
        Pilih Jadwal
      </button>
      {showFiksasi && (
        <FiksasiVaksinasi closeModal={handleBatal} jadwal={jadwal} user={user} />
      )}
    </>
  );
};

export default PilihJadwal;

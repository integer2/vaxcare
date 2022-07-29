import { useRouter } from "next/router";
import React, { useEffect, useRef } from "react";
import { LoadingSpinner } from "../../../../components/loading-spinner";
import AuthLayout from "../../../../modules/layouts/auth-layout";
import { API } from "../../../../services/api.service";

import { QRCodeSVG } from "qrcode.react";
import { formatDate, formatUrutan } from "../../../../utils/format";

import { useReactToPrint } from "react-to-print";

// get query from url and return as props
export async function getServerSideProps(context) {
  const { query } = context;
  const { no_tiket } = query;
  return {
    props: {
      no_tiket,
    },
  };
}

const DownloadSertifikat = (props) => {
  const [loading, setLoading] = React.useState(true);
  const [dataVaksinasi, setDataVaksinasi] = React.useState({});
  const sertifikatRef = useRef();

  const handleGetDataVaksinasi = async () => {
    try {
      const response = await API().post("/vaksinasi/getOneVaksinasiByPeserta", {
        no_tiket: props.no_tiket,
      });
      const { vaksinasi } = response.data;
      setDataVaksinasi(vaksinasi);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleGetDataVaksinasi();
    setLoading(false);
  }, []);

  const handlePrint = useReactToPrint({
    content: () => sertifikatRef.current,
  });

  if (loading) {
    return <LoadingSpinner className={"h-16 w-16 text-white fill-gray-3"} />;
  }

  if (Object.keys(dataVaksinasi).length === 0) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold text-white">
          Sertifikat Tidak Ditemukan!
        </h1>
        <p className="text-gray-8">
          Silahkan coba lagi atau kembali ke halaman sebelumnya
        </p>
      </div>
    );
  }

  return (
    <AuthLayout>
      <div className="flex flex-col gap-5">
        <div
          className="bg-gray-6 p-10 rounded-2xl w-[900px] py-20 border-4"
          ref={sertifikatRef}
        >
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-4xl font-semibold text-blue-3">
              Sertifikat Vaksinasi
            </h1>
            <p className="text-xl text-blue-3 font-medium">
              Sertifikat ini diberikan kepada
            </p>
          </div>
          <div className="flex bg-gradient-to-r from-blue-2 to-blue-3 p-4 rounded-xl gap-5 items-center max-w-[640px] mx-auto">
            <div className="flex gap-5 flex-col flex-1">
              <h1 className="text-center text-24px text-white font-medium border-b-2 leading-9">
                {dataVaksinasi.nama_lengkap}
              </h1>
              <div className="flex gap-10">
                <div>
                  <h2 className="text-white tracking-wider text-20px mb-2">
                    ID Peserta
                  </h2>
                  <p className="text-white text-20px font-medium">
                    {dataVaksinasi.id}
                  </p>
                </div>
                <div>
                  <h2 className="text-white tracking-wider text-20px mb-2">
                    Tanggal Lahir
                  </h2>
                  <p className="text-white text-20px font-medium">
                    {dataVaksinasi.tanggal_lahir}
                  </p>
                </div>
              </div>
            </div>
            <div className="p-2 bg-white rounded-xl">
              <QRCodeSVG
                value={`http://localhost:3000/peserta/sertifikat/download/${dataVaksinasi.no_tiket}`}
              />
            </div>
          </div>
          <div className="text-center text-gray-1 font-medium tracking-wide mt-8">
            <p>Telah melaksanakan</p>
            <p className="capitalize">
              Vaksinasi {formatUrutan(dataVaksinasi.tiket[0].dosis_vaksin)},
              Pada Tanggal
            </p>
            <p className="mt-2">
              {formatDate(dataVaksinasi.tiket[0].jadwal.tanggal)}
            </p>
          </div>
        </div>
        <div className="flex" onClick={handlePrint}>
          <button className="bg-multiplayer-orange text-white rounded-md px-6 py-2 font-medium mx-auto">
            Cetak Sertifikat
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default DownloadSertifikat;

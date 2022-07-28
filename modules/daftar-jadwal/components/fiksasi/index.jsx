import React, { useRef } from "react";
import ModalContainer from "../../../../components/modal-container";
import { formatDate, formatTime } from "../../../../utils/format";
import { API } from "../../../../services/api.service";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

const FiksasiVaksinasi = ({ closeModal, jadwal, user }) => {
  const dosisVaksinRef = useRef();
  const router = useRouter();

  const handleDaftar = async (e) => {
    e.preventDefault();
    const data_tiket = {
      id_peserta: user.id,
      id_jadwal: jadwal.id_jadwal,
      dosis_vaksin: dosisVaksinRef.current.value,
    };
    try {
      await API().post("/tiket/create", data_tiket);
      toast.success("Pendaftaran Berhasil");
      closeModal();
      router.push("/peserta/tiket");
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <ModalContainer onClick={closeModal}>
      <form onSubmit={handleDaftar} className="bg-white p-9 rounded-[10px]">
        <div className="flex flex-col gap-16">
          <h1 className="text-blue-3 text-32px font-semibold">
            Data Vaksinasi
          </h1>
          <div className="grid grid-cols-2 gap-14">
            <div>
              <div>
                <h3 className="text-gray-2 text-20px font-medium">
                  Id Peserta
                </h3>
                <h2 className="text-gray-1 text-24px font-medium">{user.id}</h2>
              </div>
            </div>
            <div>
              <div>
                <h3 className="text-gray-2 text-20px font-medium">
                  Nama Peserta
                </h3>
                <h2 className="text-gray-1 text-24px font-medium">
                  {user.nama}
                </h2>
              </div>
            </div>
            <div>
              <div>
                <h3 className="text-gray-2 text-20px font-medium">Tempat</h3>
                <h2 className="text-gray-1 text-24px font-medium">
                  {jadwal.lokasi}
                </h2>
              </div>
            </div>
            <div>
              <div>
                <h3 className="text-gray-2 text-20px font-medium">Waktu</h3>
                <h2 className="text-gray-1 text-24px font-medium">{`${formatTime(
                  jadwal.waktu_mulai
                )} WIB, ${formatDate(jadwal.tanggal)}`}</h2>
              </div>
            </div>
            <div>
              <div>
                <h3 className="text-gray-2 text-20px font-medium">
                  Jenis Vaksin
                </h3>
                <h2 className="text-gray-1 text-24px font-medium">
                  {jadwal["Vaksin"].nama}
                </h2>
              </div>
            </div>
            <div>
              <div>
                <h3 className="text-gray-2 text-20px font-medium">Dosis</h3>
                <input
                  className="text-gray-1 text-24px font-medium"
                  type="number"
                  placeholder="Masukkan Dosis Vaksin"
                  required
                  maxLength={1}
                  min={1}
                  ref={dosisVaksinRef}
                />
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-5">
            <button
              className="px-6 py-2 font-medium text-multiplayer-red bg-white rounded-[5px] border border-multiplayer-red"
              onClick={closeModal}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2 font-medium text-white bg-multiplayer-orange rounded-[5px] border border-multiplayer-orange"
            >
              Daftar
            </button>
          </div>
        </div>
      </form>
    </ModalContainer>
  );
};

export default FiksasiVaksinasi;

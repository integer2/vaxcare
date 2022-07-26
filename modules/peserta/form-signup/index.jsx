import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import FormAlert from "../../../components/form-validation-alert";
import { LoadingSpinner } from "../../../components/loading";
import { validasiForm } from "../../../utils/validator";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";
import { useRouter } from "next/router";

import { pesertaAuth } from "../../../services/peserta/auth.service";

const FormSignupPeserta = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = React.useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await pesertaAuth.signup(data);
      toast.success("Berhasil Membuat Akun!", {
        pauseOnFocusLoss: false,
        pauseOnHover: false,
        onClose: () => router.push("/masuk"),
      });
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer />
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-md rounded-[10px] p-10 md:px-20 pt-12 md:pt-16 pb-7 max-w-[957px] w-full"
      >
        <div className="leading-normal mb-9">
          <h1 className="text-blue-3 text-24px font-semibold">
            Silahkan Masukkan Data Diri
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-4 mb-12">
          <div>
            <label
              htmlFor="id_peserta"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              ID Peserta
            </label>
            <input
              type="text"
              id="id_peserta"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("id_peserta", validasiForm.id_peserta)}
            />
            {errors.id_peserta && (
              <FormAlert message={errors.id_peserta.message} />
            )}
          </div>
          <div>
            <label
              htmlFor="nama_lengkap"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              Nama Lengkap
            </label>
            <input
              type="text"
              id="nama_lengkap"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("nama_lengkap", validasiForm.nama_lengkap)}
            />
            {errors.nama_lengkap && (
              <FormAlert message={errors.nama_lengkap.message} />
            )}
          </div>
          <div>
            <label
              htmlFor="tanggal_lahir"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              Tanggal Lahir
            </label>
            <input
              type="date"
              id="tanggal_lahir"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("tanggal_lahir", validasiForm.tanggal_lahir)}
            />
            {errors.tanggal_lahir && (
              <FormAlert message={errors.tanggal_lahir.message} />
            )}
          </div>
          <div>
            <label
              htmlFor="jenis_kelamin"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              Jenis Kelamin
            </label>
            <select
              id="jenis_kelamin"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("jenis_kelamin", validasiForm.jenis_kelamin)}
            >
              <option value={""}>Pilih Jenis Kelamin</option>
              <option value={"L"}>Laki-Laki</option>
              <option value={"P"}>Perempuan</option>
            </select>
            {errors.jenis_kelamin && (
              <FormAlert message={errors.jenis_kelamin.message} />
            )}
          </div>
          <div>
            <label
              htmlFor="no_telp"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              Nomor Telepon
            </label>
            <input
              type="tel"
              id="no_telp"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("no_telp", validasiForm.no_telp)}
            />
            {errors.no_telp && <FormAlert message={errors.no_telp.message} />}
          </div>
          <div>
            <label
              htmlFor="password"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              Password
            </label>
            <input
              type={"password"}
              id="password"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("password", validasiForm.password)}
            />
            {errors.password && <FormAlert message={errors.password.message} />}
          </div>
          <div className=" md:col-span-2">
            <div>
              <label
                htmlFor="alamat"
                className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
              >
                Alamat
              </label>
              <textarea
                id="alamat"
                cols="30"
                rows="3"
                className="w-full border px-3 py-2 text-14px text-gray-1 border-gray-4"
                {...register("alamat", validasiForm.alamat)}
              ></textarea>
              {errors.alamat && <FormAlert message={errors.alamat.message} />}
            </div>
          </div>
        </div>
        <div>
          <div className="flex gap-5 justify-end">
            <button
              type="reset"
              className="inline-flex w-[169px] items-center justify-center py-2 leading-normal border border-multiplayer-red text-multiplayer-red bg-transparent rounded-[5px] font-medium"
            >
              Reset
            </button>
            <button
              type="submit"
              className="inline-flex w-[169px] items-center justify-center py-2 leading-normal border border-multiplayer-orange text-gray-6 bg-multiplayer-orange rounded-[5px] font-medium disabled:opacity-50"
              disabled={loading ? true : false}
            >
              {loading && <LoadingSpinner />}
              Daftar
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default FormSignupPeserta;

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { validasiForm } from "../../../utils/validator";
import FormAlert from "../../../components/form-validation-alert";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.min.css";
import { useRouter } from "next/router";
import LoadingSpinner from "../../../components/loading";
import { useAuth } from "../../../context/auth";
import { pesertaAuth } from "../../../services/peserta/auth.service";
import { getCookies } from "../../../utils/cookies";

const FormLoginPeserta = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { setUser, setIsAuthenticated, login } = useAuth();

  const [loading, setLoading] = React.useState(false);
  const router = useRouter();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await pesertaAuth.login(data);
      const result = await pesertaAuth.auth();
      setUser(result);
      setIsAuthenticated(true);
      router.push("/");
    } catch (error) {
      console.log(error);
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
        className="bg-white shadow-md rounded-[10px] p-10 md:px-20 py-16 max-w-[555px] w-full"
      >
        <div className="mb-16">
          <h1 className="text-24px font-semibold text-blue-3 text-center">
            Selamat Datang
          </h1>
          <p className="text-center font-medium text-gray-2">
            Memudahkan anda vaksin ygy
          </p>
        </div>
        <div className="flex flex-col gap-5">
          <div>
            <label
              htmlFor="id_peserta"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              No Telepon
            </label>
            <input
              type="text"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("no_telp", validasiForm.no_telp)}
            />
            {errors.no_telp && <FormAlert message={errors.no_telp.message} />}
          </div>
          <div>
            <label
              htmlFor="id_peserta"
              className="block mb-1 text-14px font-medium after:content-['*'] after:text-multiplayer-red"
            >
              Password
            </label>
            <input
              type="password"
              className="border w-full rounded px-3 py-2 text-14px text-gray-1 border-gray-4"
              {...register("password", validasiForm.password)}
            />
            {errors.password && <FormAlert message={errors.password.message} />}
          </div>
          <div>
            <div className="flex item-center gap-2">
              <input
                type="checkbox"
                id="setuju"
                className="border border-gray-4"
                {...register("isChecked", {
                  required: { message: "Anda harus menyetujui", value: true },
                })}
              />
              <label
                htmlFor="setuju"
                className="font-normal text-gray-1 text-14px"
              >
                Mematuhi semua keputusan
              </label>
            </div>
            {errors.isChecked && (
              <FormAlert message={errors.isChecked.message} />
            )}
          </div>
        </div>
        <div className="flex flex-col gap-8 mt-8">
          <button
            type="submit"
            className="w-full flex items-center justify-center bg-multiplayer-orange text-white font-medium py-2 rounded-md disabled:opacity-50"
            disabled={loading ? true : false}
          >
            {loading && <LoadingSpinner />}
            Masuk
          </button>

          <p className="text-14px text-gray-1 text-center">
            Belum punya akun ?{" "}
            <span className="font-semibold">
              <Link href="/daftar">Daftar</Link>
            </span>
          </p>

          <Link href={"/admin/masuk"}>
            <div className="w-full flex items-center justify-center bg-transparent border border-gray-2 text-gray-1 font-medium py-2 rounded-md cursor-pointer">
              Masuk Sebagai Administrator
            </div>
          </Link>
        </div>
      </form>
    </>
  );
};

export default FormLoginPeserta;

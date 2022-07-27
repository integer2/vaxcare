import React from "react";
import { useForm } from "react-hook-form";
import FormAlert from "../../../../../components/form-validation-alert";
import { useAuth } from "../../../../../context/auth";
import { pesertaService } from "../../../../../services/peserta/peserta.service";
import { validasiForm } from "../../../../../utils/validator";
import { LoadingSpinner } from "../../../../../components/loading";

import { toast } from "react-toastify";

const ProfileForm = () => {
  const [loading, setLoading] = React.useState(false);

  const { user, setUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onClick = async (data) => {
    setLoading(true);
    try {
      const response = await pesertaService.update(data);
      toast.success("Datamu berhasil disimpan");
      setUser((prevUser) => {
        return {
          ...prevUser,
          ...response.peserta,
          nama: response.peserta?.nama_lengkap,
        };
      });
    } catch (error) {
      toast.error("ID Peserta atau Nomor Telepon sudah terdaftar");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <form
      onSubmit={handleSubmit(onClick)}
      className="p-10 bg-white shadow-lg rounded-[10px]"
    >
      <h1 className="text-24px font-medium text-gray-1">Data Diri</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-4 mb-9">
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
            defaultValue={user?.id}
            value={user?.id}
            {...register("id_peserta", {
              ...validasiForm.id_peserta,
              value: user?.id,
            })}
            disabled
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
            defaultValue={user?.nama_lengkap}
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
            defaultValue={user?.tanggal_lahir}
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
            defaultValue={user?.jenis_kelamin}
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
            defaultValue={user?.no_telp}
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
            defaultValue={user?.password}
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
              defaultValue={user?.alamat}
            ></textarea>
            {errors.alamat && <FormAlert message={errors.alamat.message} />}
          </div>
        </div>
      </div>
      <div>
        <button
          className="ml-auto flex max-w-[169px] w-full p-2 items-center justify-center bg-multiplayer-orange text-white font-medium rounded-[5px] disabled:opacity-50"
          disabled={loading}
        >
          {loading && <LoadingSpinner />}
          Simpan
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;

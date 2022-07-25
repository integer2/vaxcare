import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {useForm} from "react-hook-form"

const FormLoginPeserta = () => {
  const {register, handleSubmit, formState} = useForm();


  const noTelpRef = useRef();
  const passwordRef = useRef();
  
  const handleLoginSubmit = (data) => {
    console.log(data)
  };

  const handleInputChange = (e) => {
    if(e.target === noTelpRef.current) {
      
    } else if (e.target === passwordRef.current) {

    }
  }

  return (
    <form
      onSubmit={handleSubmit(handleLoginSubmit)}
      className="bg-white shadow-md rounded-[10px] px-20 py-16 max-w-[555px] w-full"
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
            required
            ref={noTelpRef}
            onChange={handleInputChange}
            {...register("no_telp")}
          />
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
            required
            ref={passwordRef}
            onChange={handleInputChange}
            {...register("password")}
          />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" id="setuju" className="border border-gray-4" required {...register("isChecked")}/>
          <label htmlFor="setuju" className="font-normal text-gray-1 text-14px">
            Mematuhi semua keputusan
          </label>
        </div>
      </div>
      <div className="flex flex-col gap-8 mt-8">
        <button
          type="submit"
          className="w-full flex items-center justify-center bg-multiplayer-orange text-white font-medium py-2 rounded-md"
        >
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
  );
};

export default FormLoginPeserta;

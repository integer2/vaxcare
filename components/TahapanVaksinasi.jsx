/* eslint-disable @next/next/no-img-element */
import React from "react";
import tahapanVaksinasiData from "../data/tahapan-vaksinasi.data";

const TahapanVaksinasi = () => {
  return (
    <div className="flex flex-col md:flex-row gap-5 justify-between">
      {tahapanVaksinasiData.map((data, index) => {
        return (
          <div key={index} className="flex-1">
            <div className="relative">
              <img src={data.imgUrl} alt={data.alt} />
            </div>
            <div>
              <h3 className="text-center text-blue-3 text-20px leading-normal font-semibold mb-1">
                {data.title}
              </h3>
              <p className="text-gray-2 text-14px text-center">{data.deskripsi}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TahapanVaksinasi;

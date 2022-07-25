import React from "react";
import Image from "next/image";
import homeVaccineData from "../data/home-vaccine.data";

const HomeVaccineImages = () => {
  return (
    <div className="flex flex-col md:flex-row gap-[50px] justify-center items-center">
      {homeVaccineData.map((data, index) => {
        return (
          <div key={index}>
            <Image
              src={data.imgUrl}
              height={data.height}
              width={data.width}
              objectFit="cover"
              alt={data.alt}
            />
          </div>
        );
      })}
    </div>
  );
};

export default HomeVaccineImages;

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-blue-3">
      <div className="container">
        <div className="py-[75px] flex flex-col md:flex-row gap-20">
          <div className="shrink-0">
            <div className="relative">
              <img
                src="/vaxcare.png"
                alt="vaxcare"
                className="h-20 filter brightness-0 invert"
              />
              <span className="absolute bottom-0 left-[103px] text-white text-14px">
                Sehat bersama vaksinasi
              </span>
            </div>
          </div>
          <div>
            <p className="text-white text-20px leading-normal max-w-3xl">
              Vaxcare adalah Layanan kesehatan berbasis Website untuk membantu
              penanganan covid-19 yang menyediakan fitur pendaftaran vaksinasi,
              test covid-19 dan Info seputar covid-19.-
            </p>
          </div>
        </div>
      </div>
      <div className="bg-white">
        <p className="text-center text-gray-2 py-3">
          Copyritght@2022| integerteam
        </p>
      </div>
    </footer>
  );
};

export default Footer;

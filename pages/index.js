import MainLayout from "../components/layout/MainLayout";
import Image from "next/image";
import CariJadwal from "../components/search/CariJadwal";
import HomeVaccineImages from "../components/HomeVaccineImages";
import TahapanVaksinasi from "../components/TahapanVaksinasi";

import { useRouter } from "next/router";

export default function HomePage() {
  const router = useRouter();
  const vaksinSekarang = () => {
    router.push("/jadwal");
  };
  return (
    <MainLayout>
      <div>
        <div className="relative h-[580px] -top-24">
          <div className="absolute -z-50 h-full w-full">
            <Image
              src={"/bg-home.svg"}
              layout="fill"
              objectFit="cover"
              alt="vaxcare-home"
              priority={true}
            />
          </div>
          <div className="container h-full">
            <div className="md:px-20 h-full">
              <div className="py-20 grid md:grid-cols-2 h-full items-center">
                <div className="col-span-1 space-y-10">
                  <h1 className="text-4xl text-white font-semibold leading-normal">
                    Lindungi Diri Dan Keluarga Dengan Vaksinasi
                  </h1>
                  <button
                    onClick={vaksinSekarang}
                    className="px-5 py-2 flex items-center justify-center text-blue-3 bg-white rounded-[5px] font-medium"
                  >
                    Vaksin Sekarang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative -top-44">
          <div className="container">
            <div className="md:px-20">
              <div className="relative">
                <div className="absolute right-0 -z-10 -top-[390px] hidden md:block">
                  <Image
                    src={"/nurse.png"}
                    width={451}
                    height={487}
                    alt="nurse"
                  />
                </div>
                <CariJadwal />
              </div>
            </div>
          </div>
          <div className="container mt-10">
            <HomeVaccineImages />
          </div>
          <div className="container mt-20">
            <h1 className="text-32px font-semibold text-dark-2 text-center leading-normal mb-10">
              Proses Tahapan <span className="text-blue-3">Vaksinasi</span>
            </h1>
            <TahapanVaksinasi />
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

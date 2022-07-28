import React from "react";
import {
  DashboardCardGreen,
  DashboardCardOrange,
  DashboardCardRed,
} from "../../../components/dashboard-card";
import { useVaksinasi } from "../../../context/vaksinasi";

const DashboardCardCounter = () => {
  const { statusCount } = useVaksinasi();

  const statusCountObj = statusCount.reduce((acc, curr) => {
    acc[curr.status] = curr.statusCount;
    return acc;
  }, {});

  return (
    <div className="flex gap-5 mb-6">
      <DashboardCardOrange
        label={"Pendaftar"}
        counter={statusCountObj.menunggu ? statusCountObj.menunggu : 0}
      />
      <DashboardCardGreen
        label={"Selesai Divaksin"}
        counter={statusCountObj.divaksin ? statusCountObj.divaksin : 0}
      />
      <DashboardCardRed
        label={"Pembatalan"}
        counter={statusCountObj.batal ? statusCountObj.batal : 0}
      />
    </div>
  );
};

export default DashboardCardCounter;

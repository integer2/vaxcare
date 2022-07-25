import React from "react";
import {
  DashboardCardGreen,
  DashboardCardOrange,
  DashboardCardRed,
} from "../../../components/dashboard-card";

const DashboardPeserta = () => {
  return (
    <div>
      <div className="flex w-full gap-5">
        <DashboardCardOrange counter={0} label={"Total Vaksin"} />
        <DashboardCardGreen counter={0} label={"Total Vaksin"} />
        <DashboardCardRed counter={0} label={"Total Vaksin"} />
      </div>
    </div>
  );
};

export default DashboardPeserta;

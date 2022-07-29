import React from "react";
import { useAuth } from "../../../context/auth";
import { useTiket } from "../../../context/tiket";
import TiketCard from "./components/tiket-card";
import TiketContainer from "./components/tiket-container";

const TiketMenu = () => {
  const { tiketPeserta } = useTiket();
  const { user } = useAuth();
  return (
    <TiketContainer>
      {tiketPeserta.map((tiket, index) => (
        <TiketCard dataTiket={tiket} user={user} key={index} />
      ))}
    </TiketContainer>
  );
};

export default TiketMenu;

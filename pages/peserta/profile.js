import React from "react";
import MainLayout from "../../components/layout/MainLayout";
import MenuLayout from "../../modules/layouts/menu-layout";
import Profile from "../../modules/peserta/profile";

const ProfilePesertaPage = () => {
  return (
    <MainLayout>
      <MenuLayout>
        <Profile />
      </MenuLayout>
    </MainLayout>
  );
};

export default ProfilePesertaPage;

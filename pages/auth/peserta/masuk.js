import React from "react";
import FormLoginPeserta from "../../../modules/peserta/form-login";
import AuthLayout from "../../../modules/layouts/auth-layout";

const PesertaMasukPage = () => {
  return (
    <AuthLayout>
      <FormLoginPeserta />
    </AuthLayout>
  );
};

export default PesertaMasukPage;

import React from "react";
import AuthLayout from "../../../modules/layouts/auth-layout";
import FormSignupPeserta from "../../../modules/peserta/form-signup";

const PesertaDaftarPage = () => {
  return (
    <AuthLayout>
      <FormSignupPeserta />
    </AuthLayout>
  );
};

export default PesertaDaftarPage;

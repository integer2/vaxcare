import React from "react";
import DownloadSertifikatModule from "../../../modules/download-sertifikat";
import AuthLayout from "../../../modules/layouts/auth-layout";

// get query from url and return as props
export async function getServerSideProps(context) {
  const { query } = context;
  const { no_tiket } = query;
  return {
    props: {
      no_tiket,
    },
  };
}

const DownloadSertifikat = (props) => {
  return (
    <AuthLayout>
      <DownloadSertifikatModule {...props} />
    </AuthLayout>
  );
};

export default DownloadSertifikat;

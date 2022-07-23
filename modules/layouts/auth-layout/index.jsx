import React from "react";
import { useRouter } from "next/router";

import { ArrowLeftIcon } from "@heroicons/react/solid";

const AuthLayout = ({children}) => {
  const router = useRouter()
  return (
    <div className="bg-blue-3 py-16 min-h-screen flex h-full flex-col relative">
      <button
        onClick={() => {
          router.push("/");
        }}
        className="absolute top-6 left-6"
      >
        <ArrowLeftIcon className="h-8 w-8 text-white" />
      </button>
      <div className="container h-full w-full flex items-center justify-center my-auto">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;

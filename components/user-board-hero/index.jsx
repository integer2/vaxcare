import { UserIcon } from "@heroicons/react/outline";
import { useRouter } from "next/router";
import React from "react";
import { useAuth } from "../../context/auth";

const UserBoardHero = () => {
  const { user } = useAuth();
  const router = useRouter();
  return (
    <div className="w-full relative h-[268px]  bg-blue-3">
      <div className="flex container">
        <div className="flex flex-col items-center justify-center py-12 max-w-[274px] w-full gap-4">
          <div className="h-[100px] w-[100px] bg-white rounded-full flex p-5">
            <UserIcon className="text-gray-1" />
          </div>
          <div className="text-white text-center">
            <p className="mb-2 text-24px font-medium">{user?.nama}</p>
            <p className="font-medium">{user?.id}</p>
          </div>
        </div>
        <div className="w-full pt-20">
          <div className="outline-[3px] outline outline-white w-full block rounded-lg py-5 px-4 text-24px font-medium text-white capitalize">
            {
              // create label from router pathname with last word as label and remove underscore
              router.pathname.split("/").pop().replace(/_/g, " ")
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserBoardHero;

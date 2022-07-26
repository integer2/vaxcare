import React from "react";
import { useAuth } from "../../../../../context/auth";
import { UserGroupIcon, UserIcon, UsersIcon } from "@heroicons/react/outline";

const ProfileHeaderCard = ({ user }) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div
      id="profile-header"
      className="flex bg-white shadow-lg p-10 rounded-[10px] justify-between"
    >
      <div className="flex items-center gap-10">
        <div>
          <div className="h-[100px] w-[100px] bg-white rounded-full flex shadow-lg border p-5">
            <UserIcon  className="text-gray-1"/>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="text-24px text-gray-1 font-medium mb-2">
            {user?.nama}
          </div>
          <table className="text-gray-7 leading-7">
            <tbody>
              <tr>
                <td>ID</td>
                <td>:</td>
                <td>{user?.id}</td>
              </tr>
              <tr>
                <td>No</td>
                <td>:</td>
                <td>{user?.no_telp}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex-1">
        <button
          onClick={handleLogout}
          className="bg-multiplayer-red text-white flex justify-center items-center max-w-[169px] w-full ml-auto p-2 rounded-[5px] font-medium"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfileHeaderCard;

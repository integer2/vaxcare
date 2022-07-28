import React from "react";
import { useAuth } from "../../../context/auth";
import ProfileForm from "./components/profile-form";
import ProfileHeaderCard from "./components/profile-header-card";

const Profile = () => {
  const { user } = useAuth();
  if (user)
    return (
      <div className="flex flex-col gap-6">
        <ProfileHeaderCard user={user} />
        <ProfileForm user={user} />
      </div>
    );
};

export default Profile;

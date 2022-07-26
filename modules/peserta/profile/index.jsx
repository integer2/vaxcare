import React from "react";
import { useAuth } from "../../../context/auth";
import ProfileHeaderCard from "./components/profile-header-card";

const Profile = () => {
  const { user } = useAuth();
  return (
    <div>
      <ProfileHeaderCard user={user} />
    </div>
  );
};

export default Profile;

import React, { useContext } from "react";
import { ProfileContext } from "../context/ProfileContext";

function ViewProfile() {
  const { profile } = useContext(ProfileContext);

  return (
    <div>
      <h2>View Profile</h2>
      <p><strong>Name:</strong> {profile.name || "-"}</p>
      <p><strong>Email:</strong> {profile.email || "-"}</p>
      <p><strong>Age:</strong> {profile.age || "-"}</p>
    </div>
  );
}

export default ViewProfile;

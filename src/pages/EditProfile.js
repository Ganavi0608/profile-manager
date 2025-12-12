import React, { useContext, useState } from "react";
import { ProfileContext } from "../context/ProfileContext";

function EditProfile() {
  const { profile, updateProfile } = useContext(ProfileContext);
  const [form, setForm] = useState(profile);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleUpdate = () => { updateProfile(form); alert("Profile Updated!"); };

  return (
    <div>
      <h2>Edit Profile</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <button onClick={handleUpdate}>Update Profile</button>
    </div>
  );
}

export default EditProfile;

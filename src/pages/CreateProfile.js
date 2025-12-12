import React, { useContext, useState } from "react";
import { ProfileContext } from "../context/ProfileContext";

function CreateProfile() {
  const { profile, updateProfile } = useContext(ProfileContext);
  const [form, setForm] = useState(profile);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = () => { updateProfile(form); alert("Profile Created!"); };

  return (
    <div>
      <h2>Create Profile</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="age" placeholder="Age" value={form.age} onChange={handleChange} />
      <button onClick={handleSubmit}>Save Profile</button>
    </div>
  );
}

export default CreateProfile;

import React, { useState } from "react";
import { ProfileProvider } from "./context/ProfileContext";
import CreateProfile from "./pages/CreateProfile";
import EditProfile from "./pages/EditProfile";
import ViewProfile from "./pages/ViewProfile";
import "./App.css";

function App() {
  const [page, setPage] = useState("create");

  return (
    <ProfileProvider>
      <div className="container">
        <h1>Profile Manager</h1>
        <div className="nav-buttons">
          <button onClick={() => setPage("create")}>Create Profile</button>
          <button onClick={() => setPage("edit")}>Edit Profile</button>
          <button onClick={() => setPage("view")}>View Profile</button>
        </div>
        {page === "create" && <CreateProfile />}
        {page === "edit" && <EditProfile />}
        {page === "view" && <ViewProfile />}
      </div>
    </ProfileProvider>
  );
}

export default App;

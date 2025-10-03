import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UserForm from "./components/UserForm";
import UserDetails from "./pages/UserDetails";

function App() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => setUsers([user, ...users]); // Add new user at the top

  return (
    <Router>
      <div>
        <UserForm addUser={addUser} />
        <Routes>
          <Route path="/" element={<Home users={users} setUsers={setUsers} />} />
          <Route path="/user/:id" element={<UserDetails users={users} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

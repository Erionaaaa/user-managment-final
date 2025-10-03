import React, { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import { useNavigate } from "react-router-dom";

const Home = ({ users, setUsers }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Fetch users from API on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    if (users.length === 0) fetchUsers();
  }, [setUsers, users.length]);

  // Filtered users
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>User List</h1>
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filteredUsers.length === 0 ? (
        <p>No users found.</p>
      ) : (
        filteredUsers.map((user, index) => (
          <div key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
            <UserCard user={user} />
          </div>
        ))
      )}
    </div>
  );
};

export default Home;

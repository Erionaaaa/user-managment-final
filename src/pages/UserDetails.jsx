import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const UserDetails = ({ users }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id.toString() === id);

  if (!user) return <p>User not found.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{user.name}'s Details</h2>
      <p><strong>Email:</strong> {user.email}</p>
      {user.address && (
        <p>
          <strong>Address:</strong> {user.address.street}, {user.address.city}
        </p>
      )}
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Website:</strong> {user.website}</p>
      <button onClick={() => navigate(-1)}>Go Back</button>
    </div>
  );
};

export default UserDetails;

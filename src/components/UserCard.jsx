import React from "react";

const UserCard = ({ user }) => {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>Email: {user.email}</p>
      {user.company && <p>Company: {user.company.name}</p>}
    </div>
  );
};

export default UserCard;

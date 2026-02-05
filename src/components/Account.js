import React, { useState } from "react";

const Account = ({ user, setUser, onLogout }) => {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState("");

  const handleUpdate = () => {
    const updatedUser = { ...user, name, email };
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setMessage("Account updated successfully!");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h2>Account Info</h2>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ display: "block", width: "100%", margin: "10px 0" }}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", width: "100%", margin: "10px 0" }}
      />
      <button onClick={handleUpdate}>Update</button>
      {message && <p style={{ color: "green" }}>{message}</p>}
      <hr />
      <button onClick={onLogout}>Logout</button>
    </div>
  );
};

export default Account;

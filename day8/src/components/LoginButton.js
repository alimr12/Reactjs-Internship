import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

function LoginButton() {
  const { user, login } = useContext(AuthContext);

  const handleLogin = () => {
    login({ name: "Ali", email: "ali@example.com" });
  };

  return (
    <div className="panel">
      {user ? (
        <>
          <h2>Dashboard</h2>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </>
      ) : (
        <>
          <h2>Login Page</h2>
          <button onClick={handleLogin}>Login</button>
        </>
      )}
    </div>
  );
}

export default LoginButton;

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
 const navigate = useNavigate();
  const login = () => {
    const data = { username: username, password: password }; //because formik isnt used so have to manually define data
    axios.post("http://localhost:3001/auth/login", data).then((response) => {
      if (response.data.error) {
        alert(response.data.error);
      } else {
        //check if there is an error during login
        sessionStorage.setItem("accessToken", response.data);
        navigate('/')
      } //name , where token is from
      console.log(response.data);
    });
  };
  return (
    <div className="loginContainer">
      <input
        type="text"
        placeholder="Username"
        onChange={(event) => {
          setUsername(event.target.value);
        }}
      />
      <input
        type="password"
        placeholder="Password"
        onChange={(event) => {
          setPassword(event.target.value);
        }}
      />
      <button onClick={login}> Login</button>
    </div>
  );
}

export default Login;

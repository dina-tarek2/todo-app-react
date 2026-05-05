import { useState, useEffect } from "react";
import PasswordInput from "./common/PasswordInput";

const RegisterForm = () => {
  const [username, setUsername] = useState(
    localStorage.getItem("username") || "",
  );

  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [email, setEmail] = useState(localStorage.getItem("email") || "");

  const [confirmText, setConfirmText] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(false);

  useEffect(() => {
    localStorage.setItem("username", username);
  }, [username]);

  useEffect(() => {
    localStorage.setItem("email", email);
  }, [email]);

  return (
    <div className="rounded-lg w-96 h-120 flex flex-col items-center bg-[#1a1e21] pt-12 gap-5">
      <h1 className="font-bold text-3xl">Join Us</h1>

      <p className="text-gray-400">Stay organized, get things done. </p>

      <div className="flex flex-col gap-5 pb-5">
        <input
          className="w-66 h-9 bg-[#222629] rounded-md px-3 text-sm outline-none"
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
        />

        <input
          className="w-66 h-9 bg-[#222629] rounded-md px-3 text-sm outline-none"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <PasswordInput
          value={password}
          placeholder="Password"
          setValue={setPassword}
          show={showPassword}
          setShow={setShowPassword}
        />

        <PasswordInput
          value={confirmText}
          placeholder="Confirm Password"
          setValue={setConfirmText}
          show={confirmPassword}
          setShow={setConfirmPassword}
        />
      </div>
      <button className="rounded-full px-25 py-3 bg-[#7787bc]">Register</button>
    </div>
  );
};

export default RegisterForm;

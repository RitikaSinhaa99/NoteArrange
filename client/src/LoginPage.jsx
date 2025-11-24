import React, { useState } from "react";
import axios from "axios";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLoginSubmit = async () => {
    try {
      if (!email || !password) {
        alert("Email or password is invalid");
        return;
      }

      const res = await axios.post("http://localhost:5000/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert(res.data.message);
      window.location.href = "/dashboard";
    } catch (error) {
      alert("Login failed");
      console.log("error", error);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: "url('/zz.jpg')" }}   // <-- FIXED
    >
      <div className="card w-full max-w-md bg-white/80 backdrop-blur-md shadow-xl p-8 rounded-2xl">
        <h1 className="text-3xl font-bold text-center mb-6">Welcome Back</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleLoginSubmit();
          }}
        >
          {/* Email */}
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text font-semibold">Email</span>
            </label>
            <input
              type="email"
              className="input input-bordered w-full"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="form-control mb-6">
            <label className="label">
              <span className="label-text font-semibold">Password</span>
            </label>
            <input
              type="password"
              className="input input-bordered w-full"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Login Button */}
          <button type="submit" className="btn btn-primary w-full mb-3">
            Login
          </button>

          <p className="text-center text-gray-800">
            Don’t have an account?{" "}
            <a className="text-blue-600 font-semibold" href="/signup">
              Sign up
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}


"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!isLogin && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(
        isLogin ? "/api/login" : "/api/signup",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.message || "Something went wrong."
        );
        return;
      }

      // SIGNUP SUCCESS
      if (
        !isLogin &&
        data.message === "Signup successful"
      ) {
        setMessage(
          "Account created successfully. Please log in."
        );

        setIsLogin(true);
        setPassword("");
        setConfirmPassword("");

        return;
      }

      // LOGIN SUCCESS
      if (
        isLogin &&
        data.message === "Login successful"
      ) {
        router.replace("/");
        router.refresh();

        return;
      }

      setMessage(
        data.message || "Something went wrong."
      );

    } catch (error) {
      console.error(
        "Authentication request failed:",
        error
      );

      setMessage(
        "Could not contact the server. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMode = () => {
    setIsLogin((current) => !current);

    setMessage("");
    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h1 className="login-title">
          {isLogin ? "Login" : "Signup"}
        </h1>

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            placeholder="Enter Name"
            className="login-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="username"
            required
          />

          {!isLogin && (
            <input
              type="email"
              placeholder="Enter Email"
              className="login-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          )}

          <input
            type="password"
            placeholder="Enter Password"
            className="login-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={
              isLogin
                ? "current-password"
                : "new-password"
            }
            required
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="login-input"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              autoComplete="new-password"
              required
            />
          )}

          {message && (
            <p
              role="status"
              aria-live="polite"
              className="auth-message"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Signup"}
          </button>

        </form>

        <p className="signup-text">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <span
            onClick={toggleMode}
            style={{
              color: "#ffd700",
              marginLeft: "5px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

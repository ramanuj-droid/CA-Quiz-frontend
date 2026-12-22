
"use client";

import { useState } from "react";
import {
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  GraduationCap,
  LogIn,
  UserPlus,
} from "lucide-react";

import styles from "./AuthForm.module.scss";

type AuthMode = "login" | "register";

export default function AuthForm() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    exam: "",
  });

  const isRegister = mode === "register";

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setShowPassword(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isRegister) {
      console.log("Registration Data:", form);
    } else {
      console.log("Login Data:", {
        email: form.email,
        password: form.password,
      });
    }

    // Connect authentication API here.
  };

  const exams = [
    "UPSC",
    "SSC",
    "Banking",
    "Railway",
    "State PSC",
    "Defence",
    "Teaching",
    "Other",
  ];

  return (
    <section className={styles.formSection}>
      <div className={styles.formCard}>
        {/* Login / Register Toggle */}
        <div className={styles.modeToggle}>
          <button
            type="button"
            className={!isRegister ? styles.active : ""}
            onClick={() => switchMode("login")}
            aria-pressed={!isRegister}
          >
            <LogIn size={19} />
            Log In
          </button>

          <button
            type="button"
            className={isRegister ? styles.active : ""}
            onClick={() => switchMode("register")}
            aria-pressed={isRegister}
          >
            <UserPlus size={19} />
            Register
          </button>
        </div>

        {/* Heading */}
        <div className={styles.formHeader}>
          <h1>
            {isRegister ? "Create " : "Welcome "}
            <span>{isRegister ? "Account" : "Back"}</span>
          </h1>

          <p>
            {isRegister
              ? "Join us and start your preparation today."
              : "Log in to continue your preparation."}
          </p>
        </div>

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
          {/* Username - Registration Only */}
          {isRegister && (
            <div className={styles.inputGroup}>
              <User size={22} />

              <input
                type="text"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                autoComplete="username"
                required
              />
            </div>
          )}

          {/* Email - Required in Both Modes */}
          <div className={styles.inputGroup}>
            <Mail size={22} />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              required
            />
          </div>

          {/* Password - Required in Both Modes */}
          <div className={styles.inputGroup}>
            <LockKeyhole size={22} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              autoComplete={
                isRegister ? "new-password" : "current-password"
              }
              required
            />

            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={21} /> : <Eye size={21} />}
            </button>
          </div>

          {/* Exam Preference - Registration Only and Optional */}
          {isRegister && (
            <div className={styles.inputGroup}>
              <GraduationCap size={23} />

              <select
                name="exam"
                value={form.exam}
                onChange={handleChange}
              >
                <option value="">
                  What are you preparing for? (Optional)
                </option>

                {exams.map((exam) => (
                  <option value={exam} key={exam}>
                    {exam}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Forgot Password - Login Only */}
          {!isRegister && (
            <div className={styles.forgotPassword}>
              <button type="button">
                Forgot Password?
              </button>
            </div>
          )}

          {/* Submit */}
          <button type="submit" className={styles.submitButton}>
            {isRegister ? "Create Account" : "Log In"}

            {isRegister ? (
              <UserPlus size={20} />
            ) : (
              <LogIn size={20} />
            )}
          </button>
        </form>

        {/* Bottom Switch */}
        <div className={styles.switchText}>
          {isRegister ? (
            <>
              Already have an account?
              <button type="button" onClick={() => switchMode("login")}>
                Log In
              </button>
            </>
          ) : (
            <>
              Don't have an account?
              <button type="button" onClick={() => switchMode("register")}>
                Register Now
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

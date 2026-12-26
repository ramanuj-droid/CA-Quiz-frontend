
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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

import useLogin from "../hooks/useLogin";
import useRegister from "../hooks/useRegister";

import styles from "./AuthForm.module.scss";

type AuthMode = "login" | "register";

const EXAMS = [
  { label: "UPSC", value: "UPSC" },
  { label: "SSC", value: "SSC" },
  { label: "Banking", value: "BANKING" },
  { label: "Railway", value: "RAILWAY" },
  { label: "State PSC", value: "STATE_PSC" },
  { label: "Defence", value: "DEFENCE" },
  { label: "Teaching", value: "TEACHING" },
  { label: "Other", value: "OTHER" },
];

export default function AuthForm() {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    exam: "",
  });

  const {
    login,
    loading: loginLoading,
    error: loginError,
    setError: setLoginError,
  } = useLogin();

  const {
    register,
    loading: registerLoading,
    error: registerError,
    setError: setRegisterError,
  } = useRegister();

  const isRegister = mode === "register";
  const loading = loginLoading || registerLoading;
  const error = isRegister ? registerError : loginError;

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
    setSuccessMessage("");
    setLoginError("");
    setRegisterError("");
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setSuccessMessage("");

    if (loading) return;

    if (isRegister) {
      const registeredUser = await register({
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
        examPreference: form.exam || "OTHER",
      });

      if (registeredUser) {
        setSuccessMessage(
          "Registration successful! Please log in with your account."
        );

        setForm({
          username: "",
          email: form.email,
          password: "",
          exam: "",
        });

        setMode("login");
      }

      return;
    }

    const loggedInUser = await login({
      email: form.email.trim(),
      password: form.password,
    });

    if (loggedInUser) {
      // AuthContext is updated inside useLogin.
      // Replace login page with the appropriate destination.
      if (loggedInUser.role === "ADMIN") {
        router.replace("/admin");
      } else {
        router.replace("/website");
      }
    }
  };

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

        {successMessage && (
          <p role="status" className={styles.successMessage}>
            {successMessage}
          </p>
        )}

        {error && (
          <p role="alert" className={styles.errorMessage}>
            {error}
          </p>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className={styles.form}>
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
                minLength={3}
                maxLength={30}
                required
                disabled={loading}
              />
            </div>
          )}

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
              disabled={loading}
            />
          </div>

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
              minLength={8}
              required
              disabled={loading}
            />

            <button
              type="button"
              className={styles.passwordToggle}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
              disabled={loading}
            >
              {showPassword ? (
                <EyeOff size={21} />
              ) : (
                <Eye size={21} />
              )}
            </button>
          </div>

          {isRegister && (
            <div className={styles.inputGroup}>
              <GraduationCap size={23} />

              <select
                name="exam"
                value={form.exam}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="">
                  What are you preparing for? (Optional)
                </option>

                {EXAMS.map((exam) => (
                  <option value={exam.value} key={exam.value}>
                    {exam.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {!isRegister && (
            <div className={styles.forgotPassword}>
              <button type="button">
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={loading}
          >
            <span>
              {loading
                ? isRegister
                  ? "Creating Account..."
                  : "Logging In..."
                : isRegister
                  ? "Create Account"
                  : "Log In"}
            </span>

            {!loading &&
              (isRegister ? (
                <UserPlus size={20} />
              ) : (
                <LogIn size={20} />
              ))}
          </button>
        </form>

        {/* Bottom Switch */}
        <div className={styles.switchText}>
          {isRegister ? (
            <>
              Already have an account?
              <button
                type="button"
                onClick={() => switchMode("login")}
              >
                Log In
              </button>
            </>
          ) : (
            <>
              Don't have an account?
              <button
                type="button"
                onClick={() => switchMode("register")}
              >
                Register Now
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

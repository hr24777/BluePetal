import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    const success = login(email, password);

    if (!success) {
      setError(
        "Invalid email or password. Please try again."
      );
      return;
    }

    const savedUser = localStorage.getItem("bluePetalUser");

    if (savedUser) {
      const user = JSON.parse(savedUser);

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/account");
      }
    }
  };

  return (
    <section className="login-page">
      <div className="login-card">

        <div className="login-heading">
          <p className="login-eyebrow">
            BLUE PETAL STUDIO
          </p>

          <h1>Welcome Back</h1>

          <span>
            Sign in to continue to your account.
          </span>
        </div>

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >
          <div className="form-group">
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) =>
                setEmail(event.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          {error && (
            <p className="login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
          >
            Login
          </button>
        </form>

        <div className="login-divider"></div>

        <p className="login-register">
          Don't have an account?
          <Link to="/register">
            Create an account
          </Link>
        </p>

        <Link
          to="/"
          className="login-home"
        >
          ← Back to Home
        </Link>

      </div>
    </section>
  );
}

export default Login;
import { SectionSplit } from "../../components/sectionSplit/SectionSplit";
import { Button } from "../../components/button/Button";
import { Link, useNavigate } from "react-router-dom";
import styles from "./SignIn.module.scss";
import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore";
import { useDataStore } from "../../store/useDataStore";

export const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuthStore();
  const users = useDataStore((s) => s.users);
  const navigate = useNavigate();

  const handleSignIn = () => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      login(user);
      setError("");
      navigate("/welcome");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className={styles.signIn}>
      <SectionSplit
        ratio="50-50"
        left={
          <>
            <div className={styles.title}>
              <h1>Welcome to Enable Good</h1>
              <h5>Sign In to continue your impact</h5>
            </div>
            <div className={styles.signInContainer}>
              <input
                type="email"
                name="email"
                id="signInEmail"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <input
                type="password"
                name="password"
                id="signInPassword"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && <p className="errorMessage">{error}</p>}

              <Button
                padding="padding-ulg"
                variant="primary-green"
                onClick={handleSignIn}
              >
                Sign In
              </Button>

              <div className={styles.navigate}>
                <p className={styles.forgotPassword}>Forgot your password?</p>
                <p className={styles.onboarding}>
                  Don't have an account?
                  <Link
                    to={"/onboarding"}
                    style={{
                      color: "var(--color-blue)",
                      textDecoration: "underline",
                    }}
                  >
                    Join now
                  </Link>
                </p>
              </div>
            </div>
          </>
        }
        right={
          <>
            <img
              src="/src/assets/title.png"
              alt="logo"
              className={styles.titleImg}
            />
            <img
              src="/src/assets/logo.png"
              alt="logo"
              className={styles.logoImg}
            />
          </>
        }
        rightClassName={styles.pageLogo}
        leftClassName={styles.leftLayout}
      />
    </div>
  );
};

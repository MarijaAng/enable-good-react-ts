import { Link, useNavigate } from "react-router-dom";
import styles from "./Success.module.scss";
import logo from "../../assets/logo.png";
import { useEffect } from "react";

export const Success = ({ onFinish }: { onFinish?: () => void }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/welcome");
      onFinish?.();
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate, onFinish]);
  return (
    <div className={styles.success}>
      <h1>Welcome aboard!</h1>
      <p>
        You're all set to start exploring, connecting, and making an impact.
      </p>
      <p>
        Go to
        <Link to="/" style={{ color: "var(--color-coral)" }}>
          Homepage
        </Link>
      </p>
      <div className={styles.leftLogo}>
        <img src={logo} alt="logo" />
      </div>
      <div className={styles.rightLogo}>
        <img src={logo} alt="logo" />
      </div>
    </div>
  );
};

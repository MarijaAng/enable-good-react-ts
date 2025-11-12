import { useEffect, useState } from "react";
import { useAuthStore } from "../../../store/useAuthStore";
import { useOnboardingStore } from "../../../store/useOnboardingStore";
import { Button } from "../../button/Button";
import styles from "./UserPayment.module.scss";
import type { User } from "../../../types/user";
const inputFields = [
  { name: "billingHistory", placeholder: "Billing history", type: "text" },
  { name: "paymentMethod", placeholder: "Payment method", type: "text" },
];

export const UserPayment = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { updateUser } = useOnboardingStore();
  const [userData, setUserData] = useState<User | null>(null);

  useEffect(() => {
    if (user) {
      setUserData(user);
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUserData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!isAuthenticated || !userData) return;
    await updateUser(userData);
  };

  return (
    <div className={styles.userPayment}>
      <div>
        <h3>Payment</h3>
        <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <input
            name="plan"
            type="text"
            placeholder="Subscription plan"
            value={userData?.plan || ""}
            onChange={handleChange}
          />
          {inputFields.map((field) => (
            <input
              key={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
            />
          ))}
        </form>
      </div>
      <div className={styles.actionButtons}>
        <Button variant="outline-green">Cancel subscription</Button>
        <Button variant="primary-green" onClick={handleSave}>
          Save changes
        </Button>
      </div>
    </div>
  );
};

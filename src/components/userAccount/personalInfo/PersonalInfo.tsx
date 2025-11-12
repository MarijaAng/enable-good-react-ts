import { UploadField } from "../../uploadField/UploadField";
import { Button } from "../../button/Button";
import styles from "./PersonalInfo.module.scss";
import { useAuthStore } from "../../../store/useAuthStore";
import { useOnboardingStore } from "../../../store/useOnboardingStore";
import { useEffect, useState } from "react";
import type { User } from "../../../types/user";
import { useNavigate } from "react-router-dom";

const inputFields: { name: keyof User; placeholder: string; type: string }[] = [
  { name: "organizationName", placeholder: "Organization Name", type: "text" },
  { name: "country", placeholder: "Country / Region", type: "text" },
  { name: "focusArea", placeholder: "Sector / Industry", type: "text" },
  { name: "website", placeholder: "Website (Optional)", type: "text" },
  { name: "email", placeholder: "Email address", type: "email" },
  { name: "password", placeholder: "Change password", type: "password" },
  { name: "shortDescription", placeholder: "About / short bio", type: "text" },
];

export const PersonalInfo = () => {
  const { user, isAuthenticated } = useAuthStore();
  const { updateUser } = useOnboardingStore();
  const [userData, setUserData] = useState<User | null>(null);
  const { deleteUser } = useOnboardingStore();
  const navigate = useNavigate();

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

  const handleDeleteUser = () => {
    deleteUser();
    navigate("/");
  };

  return (
    <div className={styles.personalInfo}>
      <div>
        <h3>Personal Information</h3>
        <form style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {inputFields.map((field) => (
            <input
              key={field.name}
              name={field.name}
              type={field.type}
              value={userData?.[field.name] ?? ""}
              placeholder={field.placeholder}
              onChange={handleChange}
            />
          ))}
          <UploadField uploadType="Accepted: PNG, JPG, SVG" />
        </form>
      </div>
      <div className={styles.actionButtons}>
        <Button variant="outline-green" onClick={handleDeleteUser}>
          Delete account
        </Button>
        <Button variant="primary-green" onClick={handleSave}>
          Save changes
        </Button>
      </div>
    </div>
  );
};

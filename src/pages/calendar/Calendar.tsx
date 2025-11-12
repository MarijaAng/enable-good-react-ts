import { useGoogleLogin } from "@react-oauth/google";
import { Button } from "../../components/button/Button";
import { GoogleCalendar } from "../../components/googleCalendar/GoogleCalendar";
import styles from "./Calendar.module.scss";
import axios from "axios";
import { SectionHeader } from "../../components/sectionHeader/SectionHeader";

export const Calendar = () => {
  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const accessToken = tokenResponse.access_token;
      localStorage.setItem("token", accessToken);
      try {
        const response = axios.get(
          "https://www.googleapis.com/calendar/v3/calendars/primary/events",
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );
        console.log("Calendar events:", (await response).data);
      } catch (error) {
        console.error("Error fetching calendar data:", error);
      }
    },
    onError: (error) => console.error("Login Failed:", error),
    scope: "https://www.googleapis.com/auth/calendar",
  });
  return (
    <SectionHeader title="Calendar">
      <GoogleCalendar />
      <div className={styles.signInButton}>
        <Button variant="primary-green" onClick={() => login()}>
          SignIn with Google
        </Button>
      </div>
    </SectionHeader>
  );
};

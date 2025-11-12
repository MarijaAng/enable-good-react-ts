import { useState } from "react";
import axios from "axios";
import { Button } from "../button/Button";
import { Link } from "react-router-dom";
import styles from "./Calendar.module.scss";

export const AddEventToCalendar = () => {
  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());
  const [title, setTitle] = useState("");

  const formatDateTimeLocal = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const handleAddEvent = async () => {
    const accessToken = localStorage.getItem("token");
    const calendarId = "marija.ang9@gmail.com";
    const event = {
      summary: title,
      start: {
        dateTime: startDate.toISOString(),
        timeZone: "Europe/Belgrade",
      },
      end: {
        dateTime: endDate.toISOString(),
        timeZone: "Europe/Belgrade",
      },
      attendees: [{ email: "marija.ang9@gmail.com" }],
    };

    try {
      const response = await axios.post(
        `https://www.googleapis.com/calendar/v3/calendars/${calendarId}/events`,
        event,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Event created:", response.data);
      alert("Event added to Google Calendar!");
    } catch (error) {
      console.error("Error creating event:", error);
      alert("Failed to add event to Google Calendar.");
    }
  };

  return (
    <>
      <div className={styles.addEventContainer}>
        <div className={styles.meetingTitle}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Schedule a Meeting"
          />
        </div>
        <div className={styles.dateInputs}>
          <input
            value={formatDateTimeLocal(startDate)}
            onChange={(e) => setStartDate(new Date(e.target.value))}
            type="datetime-local"
          />

          <input
            value={formatDateTimeLocal(endDate)}
            onChange={(e) => setEndDate(new Date(e.target.value))}
            type="datetime-local"
          />
        </div>

        <div className={styles.buttonsActions}>
          <Link to="/welcome">
            <Button variant="outline-green">Back to Dashboard</Button>
          </Link>
          <Button onClick={handleAddEvent} variant="primary-green">
            Send Request
          </Button>
        </div>
      </div>
    </>
  );
};

import { useState, useEffect } from "react";
import Sidebar from "../Components/Sidebar";
import { FiUser, FiMoon, FiSun } from "react-icons/fi";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [autoCheckIn, setAutoCheckIn] = useState(false);

  const [language, setLanguage] = useState("English");
  const [notificationFrequency, setNotificationFrequency] =
    useState("Daily");

  const [preferredFloor, setPreferredFloor] =
    useState("Floor 1");

  const [bookingDuration, setBookingDuration] =
    useState("Full Day");

  const [name, setName] = useState("Harpreet");
  const [email, setEmail] = useState(
    "harpreet@example.com"
  );

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("deskflow-settings")
    );

    if (saved) {
      setDarkMode(saved.darkMode || false);
      setEmailNotifications(saved.emailNotifications ?? true);
      setAutoCheckIn(saved.autoCheckIn || false);
      setLanguage(saved.language || "English");
      setNotificationFrequency(
        saved.notificationFrequency || "Daily"
      );
      setPreferredFloor(
        saved.preferredFloor || "Floor 1"
      );
      setBookingDuration(
        saved.bookingDuration || "Full Day"
      );
      setName(saved.name || "Harpreet");
      setEmail(
        saved.email || "harpreet@example.com"
      );
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const handleSave = () => {
    const settings = {
      darkMode,
      emailNotifications,
      autoCheckIn,
      language,
      notificationFrequency,
      preferredFloor,
      bookingDuration,
      name,
      email,
    };

    localStorage.setItem(
      "deskflow-settings",
      JSON.stringify(settings)
    );

    alert("Settings Saved Successfully!");
  };

  const handleReset = () => {
    localStorage.removeItem("deskflow-settings");
    window.location.reload();
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1>Settings</h1>

        <div className="panel">

          {/* PROFILE CARD */}

          <div
            style={{
              textAlign: "center",
              marginBottom: "30px",
            }}
          >
            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#2563eb",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 15px",
                fontSize: "35px",
              }}
            >
              <FiUser />
            </div>

            <h2>{name}</h2>
            <p>{email}</p>
          </div>

          {/* PROFILE INFO */}

          <h2>Profile Information</h2>

          <div className="booking-form">

            <label>Name</label>

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

          </div>

          <br />

          <h2>Workspace Preferences</h2>

          <div className="settings-item">
            <label>Theme Selector</label>

            <select
              value={darkMode ? "Dark" : "Light"}
              onChange={(e) =>
                setDarkMode(
                  e.target.value === "Dark"
                )
              }
            >
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>

          <div className="settings-item">
            <label>Dark Mode</label>

            <input
              type="checkbox"
              checked={darkMode}
              onChange={() =>
                setDarkMode(!darkMode)
              }
            />
          </div>

          <div className="settings-item">
            <label>Email Notifications</label>

            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={() =>
                setEmailNotifications(
                  !emailNotifications
                )
              }
            />
          </div>

          <div className="settings-item">
            <label>Auto Check-In</label>

            <input
              type="checkbox"
              checked={autoCheckIn}
              onChange={() =>
                setAutoCheckIn(
                  !autoCheckIn
                )
              }
            />
          </div>

          <div className="settings-item">
            <label>Language</label>

            <select
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value)
              }
            >
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>

          <div className="settings-item">
            <label>Notification Frequency</label>

            <select
              value={notificationFrequency}
              onChange={(e) =>
                setNotificationFrequency(
                  e.target.value
                )
              }
            >
              <option>Instant</option>
              <option>Daily</option>
              <option>Weekly</option>
            </select>
          </div>

          <div className="settings-item">
            <label>Preferred Floor</label>

            <select
              value={preferredFloor}
              onChange={(e) =>
                setPreferredFloor(
                  e.target.value
                )
              }
            >
              <option>Floor 1</option>
              <option>Floor 2</option>
              <option>Floor 3</option>
            </select>
          </div>

          <div className="settings-item">
            <label>
              Default Booking Duration
            </label>

            <select
              value={bookingDuration}
              onChange={(e) =>
                setBookingDuration(
                  e.target.value
                )
              }
            >
              <option>Half Day</option>
              <option>Full Day</option>
              <option>Custom</option>
            </select>
          </div>

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginTop: "25px",
            }}
          >
            <button
              className="book-btn"
              onClick={handleSave}
            >
              💾 Save Settings
            </button>

            <button
              className="book-btn"
              onClick={handleReset}
              style={{
                background: "#ef4444",
              }}
            >
              🔄 Reset Settings
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Settings;
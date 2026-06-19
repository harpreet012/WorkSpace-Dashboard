import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import { DESKS, FLOORS } from "../Data/Desks";

const FloorMap = () => {
  const [selectedFloor, setSelectedFloor] = useState("floor-1");
  const [windowOnly, setWindowOnly] = useState(false);
  const [meetingOnly, setMeetingOnly] = useState(false);
  const [selectedDesk, setSelectedDesk] = useState(null);

  let filteredDesks = DESKS.filter(
    (desk) => desk.floorId === selectedFloor
  );

  if (windowOnly) {
    filteredDesks = filteredDesks.filter(
      (desk) => desk.isWindow
    );
  }

  if (meetingOnly) {
    filteredDesks = filteredDesks.filter(
      (desk) => desk.nearMeetingRoom
    );
  }

  const handleDeskClick = (desk) => {
    setSelectedDesk(desk);
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <div className="floor-header">
          <h1>Interactive Floor Map</h1>

          <select
            className="floor-selector"
            value={selectedFloor}
            onChange={(e) =>
              setSelectedFloor(e.target.value)
            }
          >
            {FLOORS.map((floor) => (
              <option
                key={floor.id}
                value={floor.id}
              >
                {floor.name}
              </option>
            ))}
          </select>
        </div>

        {/* Filters */}

        <div className="filters">
          <button
            onClick={() =>
              setWindowOnly(!windowOnly)
            }
          >
            {windowOnly
              ? "✓ Window Seats"
              : "Window Seats"}
          </button>

          <button
            onClick={() =>
              setMeetingOnly(!meetingOnly)
            }
          >
            {meetingOnly
              ? "✓ Meeting Room Nearby"
              : "Meeting Room Nearby"}
          </button>
        </div>

        {/* Desk Grid */}

        <div className="floor-map">
          {filteredDesks.map((desk) => (
            <div
              key={desk.id}
              className={`desk ${desk.status}`}
              onClick={() =>
                handleDeskClick(desk)
              }
            >
              {desk.id}
            </div>
          ))}
        </div>

        {/* Booking Summary */}

        {selectedDesk && (
          <div className="booking-summary">
            <h2>Desk Details</h2>

            <p>
              <strong>ID:</strong>{" "}
              {selectedDesk.id}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {selectedDesk.status}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {selectedDesk.department}
            </p>

            <p>
              <strong>Window Seat:</strong>{" "}
              {selectedDesk.isWindow
                ? "Yes"
                : "No"}
            </p>

            <p>
              <strong>
                Near Meeting Room:
              </strong>{" "}
              {selectedDesk.nearMeetingRoom
                ? "Yes"
                : "No"}
            </p>

            <p>
              <strong>Occupant:</strong>{" "}
              {selectedDesk.occupant ||
                "Available"}
            </p>

            <p>
              <strong>Booked Until:</strong>{" "}
              {selectedDesk.bookedUntil ||
                "-"}
            </p>

            <p>
              <strong>Equipment:</strong>
            </p>

            <ul>
              {selectedDesk.equipment.map(
                (item, index) => (
                  <li key={index}>
                    • {item}
                  </li>
                )
              )}
            </ul>

            {selectedDesk.status ===
              "available" && (
              <button
                style={{
                  marginTop: "15px",
                  padding:
                    "10px 18px",
                  background:
                    "#22C55E",
                  color: "white",
                  border: "none",
                  borderRadius:
                    "8px",
                }}
              >
                Book Desk
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FloorMap;
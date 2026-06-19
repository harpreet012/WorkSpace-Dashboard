import Sidebar from "../Components/Sidebar";
import { FLOORS } from "../Data/Desks";

const Booking = () => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1>Desk Booking</h1>

        <div className="panel">
          <h2>Reserve Your Workspace</h2>

          <div className="booking-form">
            <label>Choose Floor</label>
            <select>
              {FLOORS.map((floor) => (
                <option key={floor.id}>
                  {floor.name}
                </option>
              ))}
            </select>

            <label>Select Date</label>
            <input type="date" />

            <label>Select Time Slot</label>
            <select>
              <option>09:00 AM - 01:00 PM</option>
              <option>01:00 PM - 05:00 PM</option>
              <option>Full Day</option>
            </select>

            <label>Special Requirements</label>
            <textarea
              placeholder="Window seat, dual monitor, standing desk..."
            />

            <button className="book-btn">
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
import Sidebar from "../Components/Sidebar";
import {
  DESKS,
  RECENT_ACTIVITY,
  UPCOMING_RESERVATIONS,
} from "../Data/Desks";

const Dashboard = () => {
  const total = DESKS.length;

  const available = DESKS.filter(
    (desk) => desk.status === "available"
  ).length;

  const occupied = DESKS.filter(
    (desk) => desk.status === "occupied"
  ).length;

  const reserved = DESKS.filter(
    (desk) => desk.status === "reserved"
  ).length;

  const occupancyRate = (
    ((occupied + reserved) / total) *
    100
  ).toFixed(0);

  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1>Workspace Dashboard</h1>

        <div className="cards">
          <div className="card">
            <h3>Total Desks</h3>
            <h2>{total}</h2>
          </div>

          <div className="card">
            <h3>Available</h3>
            <h2>{available}</h2>
          </div>

          <div className="card">
            <h3>Occupied</h3>
            <h2>{occupied}</h2>
          </div>

          <div className="card">
            <h3>Reserved</h3>
            <h2>{reserved}</h2>
          </div>

          <div className="card">
            <h3>Occupancy</h3>
            <h2>{occupancyRate}%</h2>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="panel">
            <h2>Recent Activity</h2>

            {RECENT_ACTIVITY.map((item) => (
              <div key={item.id} className="activity-item">
                <strong>{item.user}</strong>
                <p>{item.action}</p>
                <span>{item.time}</span>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Upcoming Reservations</h2>

            {UPCOMING_RESERVATIONS.map((item) => (
              <div key={item.id} className="reservation-item">
                <strong>{item.deskId}</strong>
                <p>{item.floor}</p>
                <p>{item.date}</p>
                <p>{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
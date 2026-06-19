import Sidebar from "../Components/Sidebar";
import {
  WEEKLY_TRENDS,
  PEAK_HOURS,
  DEPARTMENT_USAGE,
} from "../Data/Desks";

const Analytics = () => {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        <h1>Analytics Dashboard</h1>

        <div className="cards">
          <div className="card">
            <h3>Total Weekly Bookings</h3>
            <h2>
              {WEEKLY_TRENDS.reduce(
                (sum, day) => sum + day.bookings,
                0
              )}
            </h2>
          </div>

          <div className="card">
            <h3>Peak Usage Hour</h3>
            <h2>3 PM</h2>
          </div>

          <div className="card">
            <h3>Avg Occupancy</h3>
            <h2>72%</h2>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="panel">
            <h2>Weekly Trends</h2>

            {WEEKLY_TRENDS.map((item) => (
              <div key={item.day}>
                <strong>{item.day}</strong>
                <p>
                  Bookings: {item.bookings}
                </p>
                <p>
                  Occupancy: {item.occupancy}%
                </p>
                <hr />
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Peak Hours</h2>

            {PEAK_HOURS.map((item) => (
              <div key={item.hour}>
                <strong>{item.hour}</strong>
                <p>Usage: {item.usage}%</p>
                <hr />
              </div>
            ))}
          </div>
        </div>

        <div
          className="panel"
          style={{ marginTop: "25px" }}
        >
          <h2>Department Usage</h2>

          {DEPARTMENT_USAGE.map((dept) => (
            <div key={dept.name}>
              <strong>{dept.name}</strong>
              <p>{dept.value}%</p>
              <hr />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
const Statistics = ({
  total,
  available,
  occupied,
  reserved,
}) => {
  const occupancy = Math.round(
    ((occupied + reserved) / total) * 100
  );

  return (
    <div className="stats-grid">

      <div className="stat-card">
        <h3>Total Desks</h3>
        <h2>{total}</h2>
      </div>

      <div className="stat-card">
        <h3>Available</h3>
        <h2>{available}</h2>
      </div>

      <div className="stat-card">
        <h3>Occupied</h3>
        <h2>{occupied}</h2>
      </div>

      <div className="stat-card">
        <h3>Reserved</h3>
        <h2>{reserved}</h2>
      </div>

      <div className="stat-card">
        <h3>Occupancy</h3>
        <h2>{occupancy}%</h2>
      </div>

    </div>
  );
};

export default Statistics;
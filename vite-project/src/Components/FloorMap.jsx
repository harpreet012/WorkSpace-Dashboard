import Desk from "./Desk";

const FloorMap = ({
  desks,
  handleDeskClick,
}) => {
  return (
    <div className="floor-map-container">

      <div className="floor-map-legend">

        <div>
          <span className="legend available"></span>
          Available
        </div>

        <div>
          <span className="legend occupied"></span>
          Occupied
        </div>

        <div>
          <span className="legend reserved"></span>
          Reserved
        </div>

        <div>
          <span className="legend maintenance"></span>
          Maintenance
        </div>

      </div>

      <div className="floor-map">
        {desks.map((desk) => (
          <Desk
            key={desk.id}
            desk={desk}
            onSelect={handleDeskClick}
          />
        ))}
      </div>

    </div>
  );
};

export default FloorMap;
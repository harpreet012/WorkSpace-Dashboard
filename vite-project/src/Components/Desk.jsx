const Desk = ({ desk, onSelect }) => {
  return (
    <div
      className={`desk ${desk.status}`}
      onClick={() => onSelect(desk)}
    >
      <div className="desk-top">
        {desk.isWindow && "🪟"}
        {desk.nearMeetingRoom && "🏢"}
      </div>

      <h4>{desk.id}</h4>

      <span className="desk-status">
        {desk.status}
      </span>
    </div>
  );
};

export default Desk;    
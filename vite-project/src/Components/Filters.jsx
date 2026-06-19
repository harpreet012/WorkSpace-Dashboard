const Filters = ({
  statusFilter,
  setStatusFilter,
  windowOnly,
  setWindowOnly,
  meetingOnly,
  setMeetingOnly,
}) => {
  return (
    <div className="filters">

      <button
        onClick={() =>
          setStatusFilter("all")
        }
      >
        All
      </button>

      <button
        onClick={() =>
          setStatusFilter("available")
        }
      >
        Available
      </button>

      <button
        onClick={() =>
          setStatusFilter("occupied")
        }
      >
        Occupied
      </button>

      <button
        onClick={() =>
          setStatusFilter("reserved")
        }
      >
        Reserved
      </button>

      <button
        onClick={() =>
          setWindowOnly(!windowOnly)
        }
      >
        🪟 Window Seats
      </button>

      <button
        onClick={() =>
          setMeetingOnly(!meetingOnly)
        }
      >
        🏢 Meeting Nearby
      </button>

    </div>
  );
};

export default Filters;
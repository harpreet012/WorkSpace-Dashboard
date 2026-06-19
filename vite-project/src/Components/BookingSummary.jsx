const BookingSummary = ({ selectedDesk }) => {
  if (!selectedDesk) {
    return (
      <div className="booking-summary">
        <h2>Booking Summary</h2>
        <p>No desk selected.</p>
      </div>
    );
  }

  return (
    <div className="booking-summary">
      <h2>Selected Desk</h2>

      <p>
        <strong>Desk ID:</strong> {selectedDesk.id}
      </p>

      <p>
        <strong>Department:</strong>{" "}
        {selectedDesk.department}
      </p>

      <p>
        <strong>Status:</strong>{" "}
        {selectedDesk.status}
      </p>

      <p>
        <strong>Window Seat:</strong>{" "}
        {selectedDesk.isWindow ? "Yes" : "No"}
      </p>

      <p>
        <strong>Meeting Room Nearby:</strong>{" "}
        {selectedDesk.nearMeetingRoom ? "Yes" : "No"}
      </p>

      <p>
        <strong>Occupant:</strong>{" "}
        {selectedDesk.occupant || "Available"}
      </p>

      <button className="book-btn">
        Book This Desk
      </button>
    </div>
  );
};

export default BookingSummary;
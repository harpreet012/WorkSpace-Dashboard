import { FiBell, FiSearch } from "react-icons/fi";

const Header = () => {
  return (
    <div className="header">
      <div>
        <h1>Workspace Desk Booking</h1>
        <p>Manage bookings and workspace efficiently</p>
      </div>

      <div className="header-right">
        <div className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Search desk..."
          />
        </div>

        <button className="notification-btn">
          <FiBell />
        </button>

        <div className="profile">
          <img
            src="https://ui-avatars.com/api/?name=Harpreet"
            alt="profile"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
import { NavLink } from "react-router-dom";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

import {
  FiGrid,
  FiBook,
  FiMap,
  FiBarChart2,
  FiSettings,
  FiUser,
} from "react-icons/fi";

const menuItems = [
  {
    icon: <FiGrid />,
    label: "Dashboard",
    path: "/",
  },
  {
    icon: <FiBook />,
    label: "Booking",
    path: "/booking",
  },
  {
    icon: <FiMap />,
    label: "Floor Map",
    path: "/floormap",
  },
  {
    icon: <FiBarChart2 />,
    label: "Analytics",
    path: "/analytics",
  },
  {
    icon: <FiSettings />,
    label: "Settings",
    path: "/settings",
  },
];

const Sidebar = () => {
  const navRef = useRef(null);

  useEffect(() => {
    const items =
      navRef.current.querySelectorAll(
        ".dock-item"
      );

    items.forEach((item) => {
      item.addEventListener(
        "mouseenter",
        () => {
          gsap.to(item, {
            scale: 1.08,
            x: 12,
            duration: 0.25,
            ease: "power2.out",
          });
        }
      );

      item.addEventListener(
        "mouseleave",
        () => {
          gsap.to(item, {
            scale: 1,
            x: 0,
            duration: 0.25,
          });
        }
      );
    });
  }, []);

  return (
    <aside className="sidebar">
      <div>
        <h2 className="logo">
          DeskFlow
        </h2>

        <nav
          ref={navRef}
          className="dock-nav"
        >
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className="dock-item"
            >
              <span className="dock-icon">
                {item.icon}
              </span>

              <span>
                {item.label}
              </span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">
          <FiUser />
        </div>

        <div>
          <h4>Harpreet</h4>
          <p>Workspace Admin</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
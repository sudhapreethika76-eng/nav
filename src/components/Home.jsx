
import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaCommentDots,
  FaCamera,
  FaCog,
} from "react-icons/fa";

import "../assets/style/Navbar.css";

function Home() {
  const [active, setActive] = useState(0);

  const menu = [
    <FaHome />,
    <FaUser />,
    <FaCommentDots />,
    <FaCamera />,
    <FaCog />,
  ];

  return (
    <div className="navigation">
      <ul style={{ "--active-index": active }}>
        {menu.map((icon, index) => (
          <li
            key={index}
            className={active === index ? "active" : ""}
            onClick={() => setActive(index)}
          >
            <a href="#">{icon}</a>
          </li>
        ))}

        <div className="indicator"></div>
      </ul>
    </div>
  );
}

export default Home;
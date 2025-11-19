import React from "react";
import "./Nav.css";

const Nav = () => {
  const navOption = [
    { option: "Home", link: "#" },
    { option: "Rooms", link: "#" },
    { option: "Locations", link: "#" },
    { option: "Contact", link: "#" },
    { option: "login", link: "#" },
    { option: "Sign Up", link: "#" },
  ];
  return (
    <nav className="nav w-screen px-[50px] h-[10vh] flex items-center justify-between">
      <div className="nav-container flex items-center justify-between w-full h-full">
        <div className="nav-left w-[50%] h-full flex items-center justify-between">
          <h1 className="nav-logo text-3xl font-bold text-blue-500">
            Room Finder
          </h1>
        </div>
        <div className="nav-right h-full w-[50%] flex items-center justify-between">
          <ul className="nav-option flex items-center justify-around w-full">
            {navOption.map((item, index) => (
              <li key={index}>
                <a href={item.link} className="opt text-[20px] font-[600]">
                  {item.option}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Nav;

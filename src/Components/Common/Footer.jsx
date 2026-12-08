import React from "react";
import { Link } from "react-router-dom";

const NAV_LINKS = [
  { label: "HOME", path: "/" },
  { label: "PRIVACY", path: "/privacy" },
  { label: "ABOUT", path: "/about" },
  { label: "CONTACT", path: "/contact" },
];

function Footer() {
  return (
    <footer className="w-full px-16 py-10 flex justify-between items-center">
      <Link to="/">
        <img
          src="/Images/Logo.png"
          className="w-[150px]"
          alt="Royal Enfield"
        />
      </Link>

      <div className="flex gap-16">
        {NAV_LINKS.map((item, i) => (
          <Link
            key={i}
            to={item.path}
            className="group relative font-[Inter] text-[0.8vw] font-semibold text-[#31333a]
            transition-all duration-300 hover:text-blue-600 hover:-translate-y-1"
          >
            {item.label}

            <span
              className="absolute left-0 -bottom-2 w-0 h-[1.6px] bg-blue-600 rounded-full
              transition-all duration-300 group-hover:w-full"
            />
          </Link>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
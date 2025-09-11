"use client";
import { useState } from "react";
import {
  Home,
  BookOpen,
  Smartphone,
  Headphones,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import vikshitImg from "../assets/vikshit_img.svg";
import MCA from "../assets/MCA.svg"
import pmInternLogo from "../assets/pm_internship_logo_eng.svg"
export default function Navbar() {
  
  const [openDocs, setOpenDocs] = useState(false);
  const [openSupport, setOpenSupport] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full shadow-md fixed z-20">
      {/* Top Black Bar */}
      <div className="bg-black text-white text-xs sm:text-sm flex justify-between items-center px-4 sm:px-8 py-3">
        <div className="flex items-center space-x-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg"
            alt="India Flag"
            className="w-5 h-4"
          />
          <span>भारत सरकार / Government Of India</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4">
          <span>English ▼</span> /
          <span>Screen Reader</span> /
          <div className="flex items-center space-x-1">
            <button className="hover:underline">A-</button>
            <button className="hover:underline">A</button>
            <button className="hover:underline">A+</button>
          </div>
        </div>
      </div>

      {/* White Section */}
      <div className="backdrop-blur-md flex justify-between items-center px-4 sm:px-8 py-2">
        {/* Left logos */}
        <div className="flex items-center space-x-4 sm:space-x-8">
          <img
            src={MCA}
            alt="India Emblem"
            className="w-10 sm:w-28"
          />
          <img
            src={pmInternLogo}
            alt="PM Internship"
            className="w-10 sm:w-28"
          />
        </div>

        {/* Right buttons */}
        <div className="hidden sm:flex items-center space-x-3 sm:space-x-4">
          <button className="bg-orange-500 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-orange-600 transition">
            Youth Registration
          </button>
          <button className="bg-orange-500 text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium hover:bg-orange-600 transition">
            Login
          </button>
          <img src={vikshitImg} alt="Viksit Bharat" className="w-10 sm:w-28" />
        </div>

        {/* Mobile Hamburger */}
        <button
          className="sm:hidden text-gray-700"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Blue Navigation Bar */}
      <nav className="bg-[#0B2C61] text-white sm:mx-6 rounded-lg sm:mb-2">
        {/* Desktop Nav */}
        <div className="hidden sm:flex items-center px-6 py-2 space-x-6 text-sm font-medium">
          <NavItem icon={<Home size={16} />} label="HOME" />

          <Dropdown
            label="GUIDELINES/DOCUMENTATIONS"
            icon={<BookOpen size={16} />}
            open={openDocs}
            setOpen={setOpenDocs}
            items={["Guideline 1", "Guideline 2"]}
          />

          <NavItem label="GALLERY" />
          <NavItem label="ELIGIBILITY" />
          <NavItem icon={<Smartphone size={16} />} label="MOBILE APP" />

          <Dropdown
            label="SUPPORT"
            icon={<Headphones size={16} />}
            open={openSupport}
            setOpen={setOpenSupport}
            items={["Helpdesk", "Contact Us"]}
          />

          <NavItem label="COMPENDIUM" />
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="sm:hidden px-4 py-3 space-y-3 text-sm font-medium bg-[#0B2C61]">
            <NavItem label="HOME" mobile />
            <MobileDropdown
              label="GUIDELINES"
              items={["Guideline 1", "Guideline 2"]}
            />
            <NavItem label="GALLERY" mobile />
            <NavItem label="ELIGIBILITY" mobile />
            <NavItem label="MOBILE APP" mobile />
            <MobileDropdown
              label="SUPPORT"
              items={["Helpdesk", "Contact Us"]}
            />
            <NavItem label="COMPENDIUM" mobile />
            <div className="flex flex-col space-y-2 mt-4">
              <button className="bg-orange-500 text-white px-3 py-2 rounded-lg font-medium hover:bg-orange-600 transition">
                Youth Registration
              </button>
              <button className="bg-orange-500 text-white px-3 py-2 rounded-lg font-medium hover:bg-orange-600 transition">
                Login
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

/* ✅ Reusable Nav Item */
function NavItem({ icon, label, mobile }) {
  return (
    <div
      className={`flex items-center space-x-1 cursor-pointer hover:underline ${
        mobile ? "text-white" : ""
      }`}
    >
      {icon && icon}
      <span>{label}</span>
    </div>
  );
}

/* ✅ Reusable Dropdown (Desktop) */
function Dropdown({ label, icon, open, setOpen, items }) {
  return (
    <div
      className="relative flex items-center space-x-1 cursor-pointer"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {icon && icon}
      <span>{label}</span>
      <ChevronDown size={14} />
      {open && (
        <div className="absolute top-8 left-0 bg-white text-black shadow-lg rounded-md w-48 z-50">
          <ul className="py-2">
            {items.map((item, idx) => (
              <li
                key={idx}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ✅ Mobile Dropdown */
function MobileDropdown({ label, items }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col">
      <button
        className="flex justify-between items-center"
        onClick={() => setOpen(!open)}
      >
        {label}
        <ChevronDown
          size={14}
          className={`transform transition ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <ul className="ml-4 mt-1 space-y-1">
          {items.map((item, idx) => (
            <li key={idx} className="hover:underline cursor-pointer">
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

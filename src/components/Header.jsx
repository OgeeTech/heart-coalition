import React from "react";
import { Home, Users, Calendar, MessageSquare, CreditCard } from "lucide-react";

const NavItem = ({ icon, text, active }) => (
  <a
    href="#"
    className={`flex items-center gap-2 transition-colors whitespace-nowrap ${
      active
        ? "bg-[#01F0D0] text-black px-4 py-2 rounded-full font-bold"
        : "hover:text-[#01F0D0]"
    }`}
  >
    {icon} {text}
  </a>
);

const DoctorProfile = () => (
  <div className="flex items-center gap-3 border-r pr-4 border-gray-300">
    <img
      src="[https://fedskillstest.coalitiontechnologies.workers.dev/images/seniordoctor.png](https://fedskillstest.coalitiontechnologies.workers.dev/images/seniordoctor.png)"
      alt="Doctor"
      className="w-10 h-10 rounded-full"
      onError={(e) =>
        (e.target.src =
          "[https://via.placeholder.com/40](https://via.placeholder.com/40)")
      }
    />
    <div className="hidden lg:block whitespace-nowrap">
      <p className="text-sm font-bold text-gray-800">Dr. Jose Simmons</p>
      <p className="text-xs text-gray-500">General Practitioner</p>
    </div>
  </div>
);

const Header = () => {
  return (
    <header className="bg-white rounded-full my-4 mx-4 xl:mx-auto max-w-[1600px] px-4 md:px-6 xl:px-8 py-4 flex items-center justify-between shadow-sm border border-gray-100 sticky top-4 z-50">
      <div className="text-2xl font-bold text-[#01F0D0]">
        <img src="./img/TestLogo.svg" alt="Tech.Care Logo" className="h-8" />
      </div>
      <nav className="hidden lg:flex items-center gap-4 xl:gap-8 font-medium text-gray-600">
        <NavItem icon={<Home size={18} />} text="Overview" />
        <NavItem icon={<Users size={18} />} text="Patients" active />
        <NavItem icon={<Calendar size={18} />} text="Schedule" />
        <NavItem icon={<MessageSquare size={18} />} text="Message" />
        <NavItem icon={<CreditCard size={18} />} text="Transactions" />
      </nav>
      <div className="flex items-center gap-2 xl:gap-4 shrink-0">
        <DoctorProfile />
        <div className="flex gap-2 text-gray-600">
          <span className="hover:bg-gray-100 p-2 rounded-full cursor-pointer">
            ⚙️
          </span>
          <span className="hover:bg-gray-100 p-2 rounded-full cursor-pointer">
            ⋮
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;

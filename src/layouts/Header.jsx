import { useState } from "react";
import { Coffee, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import Btn from "../components/Btn";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/contacts", label: "Contacts" },
];

const linkClass = ({ isActive }) =>
  `transition-colors hover:text-btnBrown ${
    isActive ? "text-btnBrown" : "text-gray-400"
  }`;

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed top-0 left-0 z-[1001] w-full border-b border-gray-200 bg-[#faf7f2] shadow-md">
      <div className="mx-auto flex h-[70px] w-full max-w-[1250px] items-center justify-between gap-[24px] px-5">
        <div
          onClick={closeMenu}
          className="flex items-center gap-[12px] text-[22px] font-bold"
        >
          <Coffee className="text-btnBrown" />
          <span>
            café Erbutaecv Chehron!<span className="text-btnBrown"></span>
          </span>
        </div>

        <nav className="hidden gap-[16px] text-[14px] md:flex">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} className={linkClass}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to={"contacts"} onClick={closeMenu}>
            <Btn
              text="text-[16px]"
              bg="bg-[#713e2f]"
              color="text-[#fff]"
              children="Offer menu"
            />
          </Link>
        </div>

        <button
          type="button"
          className="text-btnBrown tracking-all flex size-10 items-center justify-center rounded-full bg-[#f1e8df] md:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-gray-200 px-9 py-5 md:hidden">
          <nav className="mb-[16px] flex flex-col items-start gap-6 text-[16px]">
            {links.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                className={linkClass}
                onClick={closeMenu}
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <Link to={"contacts"} onClick={closeMenu}>
            <Btn
              children="Offer Menu"
              text="text-[16px]"
              bg="bg-[#713e2f]"
              color="text-[#fff]"
            />
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;

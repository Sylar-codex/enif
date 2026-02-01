import { navBar } from "../../constants/navbar";
import Logo from "../util-component/logo";

function NavBar() {
  return (
    <nav className="p-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <Logo />

        <ul className="flex flex-col md:flex-row md:space-x-6 space-y-2 md:space-y-0">
          {navBar.map((nav) => (
            <li key={nav.name}>
              <a href={nav.href} className="text-white hover:text-[#04FFFF]">
                {nav.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3">
          <button className="border border-white text-white rounded-full py-2 px-5">
            Request Demo
          </button>
          <button className="bg-[#04FFFF] text-[#1B0655] rounded-full py-2 px-5">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;

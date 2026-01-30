import { navBar } from "../../constants/navbar";
import { Icon } from "../icons";
import Logo from "../util-component/logo";

function NavBar() {
  return (
    <div className="flex justify-between p-3 items-center">
      <div>
        <Logo />
      </div>
      <ul className="flex space-x-5 items-center">
        {navBar.map((nav) => (
          <li>
            <a className="" href={nav.href}>
              {nav.name}
            </a>
          </li>
        ))}
      </ul>
      <div className="flex space-x-3">
        <button className="border border-white rounded-full flex items-center justify-center py-2 px-5">
          Request Demo
        </button>
        <button className="bg-[#04FFFF] text-[#1B0655] rounded-full flex items-center justify-center py-2 px-5">
          Get Started
        </button>
      </div>
    </div>
  );
}

export default NavBar;

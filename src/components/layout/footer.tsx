import { navBar } from "../../constants/navbar";
import { Icon } from "../icons";
import Logo from "../util-component/logo";

function Footer() {
  return (
    <div className="bg-gradient-to-r from-[#371B86] to-[#280689] text-white p-5">
      <div className="flex xl:flex-row flex-col items-right justify-between space-y-5">
        <div>
          <Logo />
        </div>
        <div>
          <h2 className="font-semibold text-xl">Solutions</h2>
          <ul className="mt-4">
            {navBar.map((nav) => (
              <li>
                <a className="" href={nav.href}>
                  {nav.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold text-xl">Industries</h2>
          <ul className="mt-4">
            <li>financial Technology</li>
            <li>E-Commerce</li>
            <li>Travel and Hospitality</li>
            <li>Education</li>
          </ul>
        </div>

        <div className="flex flex-col space-y-2 md:space-y-0 md:space-x-3">
          <button className="bg-[#04FFFF] text-[#1B0655] rounded-full flex items-center justify-center py-2 px-5">
            Get Started
          </button>
          <button className="border border-white rounded-full flex items-center justify-center py-2 px-5 mt-4">
            Request Demo
          </button>
        </div>
      </div>
      <div className="mt-14 flex justify-between items-center">
        <p>&copy; 2023</p>
        <div className="flex space-x-3 items-center">
          <div className="w-9 h-9 bg-white rounded-full flex justify-center items-center">
            <Icon.Twiiter />
          </div>
          <div className="w-9 h-9 bg-white rounded-full flex justify-center items-center">
            <Icon.Linkedin />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;

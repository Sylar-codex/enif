import { Icon } from "./icons";
import Header from "./layout/header";

function Hero() {
  return (
    <div className="bg-gradient-to-r from-[#371B86] to-[#280689] text-white p-5">
      <Header />
      <div className="mx-auto xl:w-1/2 w-full p-5">
        <h3 className="text-center py-2">REQUEST DEMO</h3>
        <h2 className="text-5xl text-center font-semibold py-5">
          We’d love to hear from you
        </h2>
        <p className="text-center py-5">
          Contact us, and we will promptly respond with real-time solutions
          utilizing:
        </p>
        <ul className="flex flex-col xl:flex-row xl:justify-between justify-center items-center xl:space-y-3 space-y-3 py-8">
          <li className="flex space-x-2 items-center">
            <Icon.CheckMark />
            <p>Conventional AI</p>
          </li>
          <li className="flex space-x-2 items-center">
            <Icon.CheckMark />
            <p>Hyper-connectivity</p>
          </li>
          <li className="flex space-x-2 items-center">
            <Icon.CheckMark />
            <p>Advanced Analytics</p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Hero;

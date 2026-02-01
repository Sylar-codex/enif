import { Icon } from "./icons";
import credpalLogo from "../assets/images/CredPal - jpeg.png";

function Credpal() {
  return (
    <div className="my-16">
      <div className="flex justify-center">
        <Icon.CredpalLogo />
      </div>
      <div className="mt-8 text-center xl:w-1/2 w-full p-5 mx-auto leading-9">
        <p>
          To improve their operations, CredPal turned to Enif. By using Enif's
          AI and automation capabilities, CredPal was able to efficiently handle
          a high volume of customer inquiries, improve customer satisfaction,
          and drive growth for their business. With Enif's help, CredPal was
          able to increase conversions while reducing cost and stay ahead of the
          competition by proactively addressing customer needs based on
          data-driven insights
        </p>
      </div>

      <div className="flex justify-center items-center space-x-4 mt-7">
        <img
          className="w-14 h-14 rounded-full object-cover"
          src={credpalLogo}
        />
        <div>
          <p className="text-xl font-semibold">Credpal</p>
          <p>Head of Operation</p>
        </div>
      </div>
    </div>
  );
}

export default Credpal;

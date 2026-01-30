import PhoneInput from "react-phone-number-input";
import { Icon } from "./icons";
import InputField from "./util-component/input-field";
import { useState } from "react";
import "react-phone-number-input/style.css";
import Dropdown from "./util-component/dropdown";

function DemoForm() {
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  return (
    <div className="space-y-5 mx-auto w-1/2 p-5 mt-6">
      <div className="flex justify-between space-x-3">
        <InputField placeholder="First Name" />
        <InputField placeholder="Last Name" />
      </div>
      <InputField placeholder="Job Title" />
      <InputField placeholder="Company Name" />
      <InputField placeholder="Email Address" type="email" />
      <div className="w-full rounded-lg border-2 border-[#EAECF0] h-12 flex items-center">
        <PhoneInput
          international
          defaultCountry="NG"
          className="focus:outline-none outline-none w-full h-full focus:ring-0 px-4 py-2"
          placeholder="Enter phone number"
          value={phoneNumber}
          onChange={(value) => setPhoneNumber(value ?? "")}
        />
      </div>
      <InputField placeholder="Company Website" />
      <InputField
        placeholder="Current Monthly Processing Volume (USD)"
        type="number"
      />
      <Dropdown />
      <textarea
        placeholder="Description"
        className="w-full px-4 py-2 pr-10 border-2 border-[#EAECF0] rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer items-center resize-none h-35"
      />
      <button className="bg-[#04FFFF] text-[#1B0655] font-semibold rounded-full flex items-center justify-center p-5 w-full">
        Request Demo
      </button>
    </div>
  );
}

export default DemoForm;

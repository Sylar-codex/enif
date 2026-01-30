import { useState } from "react";
import { Icon } from "../icons";

const options = ["LinkedIn", "Google", "Referral"];

export default function Dropdown() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  const handleSelect = (option: string) => {
    setValue(option);
    setOpen(false);
  };

  return (
    <div className="relative w-full">
      <div
        onClick={() => setOpen((prev) => !prev)}
        className="flex justify-between items-center w-full px-4 py-2 pr-10 border-2 border-[#EAECF0] rounded-lg cursor-pointer focus-within:ring-2 focus-within:ring-blue-500"
      >
        <input
          type="text"
          readOnly
          value={value}
          placeholder="How did you hear about Enif"
          className="w-full bg-transparent outline-none cursor-pointer"
        />

        <span
          className={`transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        >
          <Icon.Stroke />
        </span>
      </div>

      {/* Dropdown */}
      {open && (
        <ul className="absolute z-10 mt-2 w-full rounded-lg border border-[#EAECF0] bg-white shadow-md">
          {options.map((option) => (
            <li
              key={option}
              onClick={() => handleSelect(option)}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100 text-sm"
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import { Icon } from "../icons";

function Card({ title, description }: { title: string; description: string }) {
  return (
    <div className="px-10 py-14 bg-white rounded-lg">
      <div className="bg-[#6366F1] p-1 flex justify-center items-center w-10 h-10 rounded-full">
        <Icon.ChatMessage />
      </div>

      <h2 className="text-[#101828] text-2xl font-semibold mt-3 ">{title}</h2>
      <p className="text-[#475467] mt-5">{description}</p>
    </div>
  );
}

export default Card;

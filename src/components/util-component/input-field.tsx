function InputField({
  placeholder = "enter your input",
  type = "text",
  name = "name",
}) {
  return (
    <div className="w-full rounded-lg border-2 border-[#EAECF0] h-12">
      <input
        className="outline-none h-full w-full placeholder:text-sec p-2 rounded-lg"
        name={name}
        placeholder={placeholder}
        type={type}
      />
    </div>
  );
}

export default InputField;

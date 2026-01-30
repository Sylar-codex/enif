import logo from "../../assets/images/Frame 60.png";

export default function Logo(props: any) {
  return (
    <img
      loading="lazy"
      className="logo w-24"
      alt="Enif logo"
      src={logo}
      {...props}
    />
  );
}

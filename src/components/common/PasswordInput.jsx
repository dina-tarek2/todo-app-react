import { FaEye, FaEyeSlash } from "react-icons/fa";

const PasswordInput = ({ show, value, placeholder, setValue, setShow }) => {
  return (
    <div className="flex justify-between items-center w-66 h-9 bg-[#222629] rounded-md px-3 text-sm ">
      <input
      className="outline-none"
        type={show ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        onChange={(e) => setValue(e.target.value)}
      />

      <span onClick={() => setShow(!show)}>
        {show ? <FaEye /> : <FaEyeSlash />}
      </span>
    </div>
  );
};

export default PasswordInput;

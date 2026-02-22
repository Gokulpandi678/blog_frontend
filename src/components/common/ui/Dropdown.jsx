import { useEffect, useRef } from "react";

const Dropdown = ({ open, setOpen, children }) => {

  const ref = useRef();

  // Close when clicking outside
  useEffect(() => {

    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, [setOpen]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      className="
        absolute right-0 top-full mt-2
        bg-white text-black
        shadow-2xl rounded-md
        min-w-[220px]
        animate-fadeIn
      "
    >
      {children}
    </div>
  );
};

export default Dropdown;

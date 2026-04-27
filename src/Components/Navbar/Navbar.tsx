import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { NavLink } from "../../Constant/navlink";
import { Logo } from "../../Constant/image";
import { IoReorderTwoSharp } from "react-icons/io5";
import { useState, useEffect, useRef } from "react";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (id: number) => {
    setOpenDropdown(openDropdown === id ? null : id);
  };

  return (
    <div
      ref={navRef}
      className="bg-white relative mt-5 border-b pb-5 border-gray-300 lg:flex lg:justify-center"
    >
      <div className="flex items-center justify-between px-5 lg:justify-center lg:gap-10">
        <img src={Logo} alt="Logo" className="w-40" />
        <button
          className="lg:hidden text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <RxCross2 /> : <IoReorderTwoSharp />}
        </button>
      </div>


      <div className="hidden lg:flex items-center justify-center gap-5">
        <ul className="flex items-center gap-6">
          {NavLink.map((item) => (
            <li key={item.id} className="relative">
              <span
                className={`text-lg cursor-pointer flex items-center gap-1 transition-colors duration-200 px-2 py-1 rounded ${
                  item.value ? "hover:bg-blue-700 hover:text-white" : ""
                }`}
                onClick={() => item.value && toggleDropdown(item.id)}
              >
                {item.name}
                {item.value && (
                  openDropdown === item.id
                    ? <FaChevronUp className="text-sm" />
                    : <FaChevronDown className="text-sm" />
                )}
              </span>

              {item.value && openDropdown === item.id && (
                <div className="absolute left-0 top-full mt-2 bg-blue-600 text-white min-w-45 z-50 rounded shadow-lg">
                  {/* Array values */}
                  {Array.isArray(item.value) &&
                    item.value.map((val, idx) => (
                      <div
                        key={idx}
                        className="px-4 py-2 hover:bg-blue-800 cursor-pointer text-sm transition-colors duration-150"
                        onClick={() => {
                          // handle navigation here
                          setOpenDropdown(null);
                        }}
                      >
                        {val}
                      </div>
                    ))}

                  {/* Object values */}
                  {!Array.isArray(item.value) &&
                    typeof item.value === "object" && (
                      <div className="py-2">
                        {Object.entries(item.value).map(([key, arr]) => (
                          <div key={key} className="mb-2">
                            <p className="text-xs font-bold uppercase text-blue-200 px-4 py-1">
                              {key}
                            </p>
                            {(arr as string[]).map((val, idx) => (
                              <div
                                key={idx}
                                className="px-4 py-2 hover:bg-blue-800 cursor-pointer text-sm transition-colors duration-150"
                                onClick={() => {
                                  // handle navigation here
                                  setOpenDropdown(null);
                                }}
                              >
                                {val}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex gap-3">
          <button className="border border-black text-black text-lg px-4 py-2 rounded-full hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-colors duration-200">
            Book Personalized Tour
          </button>
          <button className="border border-black bg-[#C92A91] text-white text-lg px-4 py-2 rounded-full hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-colors duration-200">
            Start Free Trial
          </button>
        </div>
      </div>

      {/* ── Mobile ── */}
      {menuOpen && (
        <div className="lg:hidden px-5 pt-4 pb-2 flex flex-col gap-2">
          <ul className="flex flex-col gap-1">
            {NavLink.map((item) => (
              <li key={item.id} className="flex flex-col">
                <span
                  className="text-lg cursor-pointer flex items-center justify-between px-3 py-2 rounded-md transition-colors duration-200 hover:bg-gray-100"
                  onClick={() => item.value && toggleDropdown(item.id)}
                >
                  {item.name}
                  {item.value && (
                    openDropdown === item.id ? <FaChevronUp /> : <FaChevronDown />
                  )}
                </span>

                {item.value && openDropdown === item.id && (
                  <div className="bg-gray-50 rounded-lg p-3 mt-1 ml-3">
                    {Array.isArray(item.value) &&
                      item.value.map((val, idx) => (
                        <div
                          key={idx}
                          className="px-2 py-1 hover:bg-blue-700 hover:text-white rounded cursor-pointer text-sm transition-colors duration-150"
                          onClick={() => {
                            // handle navigation here
                            setMenuOpen(false);
                            setOpenDropdown(null);
                          }}
                        >
                          {val}
                        </div>
                      ))}

                    {!Array.isArray(item.value) &&
                      typeof item.value === "object" && (
                        <div className="space-y-3">
                          {Object.entries(item.value).map(([key, arr]) => (
                            <div key={key}>
                              <p className="text-xs font-bold uppercase text-gray-500 mb-1">
                                {key}
                              </p>
                              {(arr as string[]).map((val, idx) => (
                                <div
                                  key={idx}
                                  className="px-2 py-1 hover:bg-blue-700 hover:text-white rounded cursor-pointer text-sm transition-colors duration-150"
                                  onClick={() => {
                                    // handle navigation here
                                    setMenuOpen(false);
                                    setOpenDropdown(null);
                                  }}
                                >
                                  {val}
                                </div>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 mt-3">
            <button className="border border-black text-black text-lg px-4 py-2 rounded-full hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
              Book Personalized Tour
            </button>
            <button className="border border-black bg-[#C92A91] text-white text-lg px-4 py-2 rounded-full hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] transition-all duration-200">
              Start Free Trial
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
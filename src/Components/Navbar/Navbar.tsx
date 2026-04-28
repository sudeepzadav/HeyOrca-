import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { NavLink } from "../../Constant/navlink";
import { Logo } from "../../Constant/image";
import { IoReorderTwoSharp } from "react-icons/io5";
import { useState, useEffect, useRef } from "react";
import { RxCross2 } from "react-icons/rx";

/* ✅ Proper type for nav items */
type NavItem = {
  id: number;
  name: string;
  value?: string[] | Record<string, string[]>;
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

  const navRef = useRef<HTMLDivElement | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navItems = NavLink as NavItem[];

  /* ✅ Close dropdown when clicking outside */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ✅ Desktop hover */
  const handleMouseEnter = (id: number, hasDropdown: boolean) => {
    if (window.innerWidth >= 1024 && hasDropdown) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setOpenDropdown(id);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      timeoutRef.current = setTimeout(() => {
        setOpenDropdown(null);
      }, 150);
    }
  };

  /* ✅ Mobile click */
  const handleClick = (id: number, hasDropdown: boolean) => {
    if (window.innerWidth < 1024 && hasDropdown) {
      setOpenDropdown(openDropdown === id ? null : id);
    }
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
          {navItems.map((item) => {
            const hasDropdown = !!item.value;

            return (
              <li
                key={item.id}
                className="relative"
                onMouseEnter={() => handleMouseEnter(item.id, hasDropdown)}
                onMouseLeave={handleMouseLeave}
              >
                <span
                  className={`text-lg cursor-pointer flex items-center gap-1 px-2 py-1 rounded transition ${
                    hasDropdown ? "hover:bg-blue-700 hover:text-white" : ""
                  }`}
                  onClick={() => handleClick(item.id, hasDropdown)}
                >
                  {item.name}

                  {hasDropdown &&
                    (openDropdown === item.id ? (
                      <FaChevronUp className="text-sm" />
                    ) : (
                      <FaChevronDown className="text-sm" />
                    ))}
                </span>

                {/* Dropdown */}
                {hasDropdown && openDropdown === item.id && (
                  <div className="absolute left-0 top-full mt-2 bg-blue-600 text-white min-w-45 rounded shadow-lg z-50">
                    
                    {/* Array */}
                    {Array.isArray(item.value) &&
                      item.value.map((val, idx) => (
                        <div
                          key={idx}
                          className="px-4 py-2 hover:bg-blue-800 cursor-pointer text-sm"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {val}
                        </div>
                      ))}

                    {/* Object */}
                    {!Array.isArray(item.value) &&
                      typeof item.value === "object" && (
                        <div className="py-2">
                          {Object.entries(item.value).map(([key, arr]) => (
                            <div key={key} className="mb-2">
                              <p className="text-xs font-bold uppercase text-blue-200 px-4 py-1">
                                {key}
                              </p>
                              {arr.map((val, idx) => (
                                <div
                                  key={idx}
                                  className="px-4 py-2 hover:bg-blue-800 cursor-pointer text-sm"
                                  onClick={() => setOpenDropdown(null)}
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
            );
          })}
        </ul>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="border border-black px-4 py-2 rounded-full hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
            Book Personalized Tour
          </button>

          <button className="border border-black bg-[#C92A91] text-white px-4 py-2 rounded-full hover:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
            Start Free Trial
          </button>
        </div>
      </div>

      {/* Mobile */}
      {menuOpen && (
        <div className="lg:hidden px-5 pt-4 pb-2 flex flex-col gap-2">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const hasDropdown = !!item.value;

              return (
                <li key={item.id} className="flex flex-col">
                  <span
                    className="text-lg flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleClick(item.id, hasDropdown)}
                  >
                    {item.name}
                    {hasDropdown &&
                      (openDropdown === item.id ? (
                        <FaChevronUp />
                      ) : (
                        <FaChevronDown />
                      ))}
                  </span>

                  {hasDropdown && openDropdown === item.id && (
                    <div className="bg-gray-50 rounded-lg p-3 mt-1 ml-3">
                      
                      {Array.isArray(item.value) &&
                        item.value.map((val, idx) => (
                          <div
                            key={idx}
                            className="px-2 py-1 hover:bg-blue-700 hover:text-white rounded text-sm cursor-pointer"
                            onClick={() => {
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
                                {arr.map((val, idx) => (
                                  <div
                                    key={idx}
                                    className="px-2 py-1 hover:bg-blue-700 hover:text-white rounded text-sm cursor-pointer"
                                    onClick={() => {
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
              );
            })}
          </ul>

          <div className="flex flex-col gap-3 mt-3">
            <button className="border border-black px-4 py-2 rounded-full">
              Book Personalized Tour
            </button>

            <button className="border border-black bg-[#C92A91] text-white px-4 py-2 rounded-full">
              Start Free Trial
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
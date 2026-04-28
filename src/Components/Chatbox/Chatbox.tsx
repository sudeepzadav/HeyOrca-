import { useState } from "react";
import { BiSolidHomeSmile, BiSolidMessageAlt } from "react-icons/bi";
import { BsChatRightTextFill } from "react-icons/bs";
import { FaChevronRight } from "react-icons/fa";
import {
  IoCheckmarkCircle,
  IoHandLeftSharp,
  IoSearch,
  IoSend,
} from "react-icons/io5";
import { MdOutlineHelpOutline } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";

const Chatbox = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setIsScrolled(e.currentTarget.scrollTop > 10);
  };

  const avatars = [
    "https://i.pravatar.cc/150?img=1",
    "https://i.pravatar.cc/150?img=2",
    "https://i.pravatar.cc/150?img=3",
  ];

  return (
    <div>
      {/* Toggle Button */}
      <div
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-50"
      >
        <span className="inline-flex items-center justify-center w-16 h-16 bg-blue-700 text-white rounded-full cursor-pointer hover:scale-110 duration-200">
          <BsChatRightTextFill className="text-3xl" />
        </span>
      </div>

      {open && (
        <div className="fixed bottom-28 right-6 w-140 h-160 shadow-xl rounded-4xl flex flex-col z-50 overflow-hidden bg-linear-to-b from-blue-600 to-blue-200 cursor-pointer">

          <div
            className={`absolute right-20 top-10 text-2xl hover:bg-white/20 w-10 h-10 flex items-center justify-center rounded-xl border-2 z-10 transition-colors duration-200 ${
              isScrolled ? "text-black border-black" : "text-white border-white"
            }`}
          >
            <button onClick={() => setOpen(false)}>
              <RxCross1 />
            </button>
          </div>

          <div
            className="flex-1 overflow-y-auto py-5 px-5"
            onScroll={handleScroll}
          >

            <div>
              <span className="flex -space-x-3 px-5 py-5 pb-20">
                {avatars.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="user"
                    className="w-15 h-15 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </span>
            </div>

            <div className="flex items-center gap-3 text-3xl text-white font-bold px-5">
              <span>Hey, there!</span> <IoHandLeftSharp />
            </div>
            <span className="flex items-center gap-3 text-3xl text-white font-bold px-5 mb-10">
              How can we help?
            </span>

            <div className="flex items-center justify-between bg-white rounded-2xl px-5 py-5">
              <p className="text-2xl flex flex-col text-gray-400">
                <span className="text-black font-semibold">
                  Send us a message
                </span>
                We'll be back online later today
              </p>
              <span>
                <IoSend className="text-blue-500 text-2xl" />
              </span>
            </div>

            <div className="bg-white flex flex-col mt-3 rounded-xl py-3 px-3">
              <div className="flex justify-between w-full px-5 items-center bg-gray-200 py-3 rounded-xl">
                <input
                  type="text"
                  placeholder="Search for help"
                  className="text-black bg-transparent outline-none w-full"
                />
                <IoSearch className="text-blue-600 text-2xl" />
              </div>

              <div className="hover:bg-gray-100 py-3 rounded-xl mt-3">
                <div className="flex justify-between w-full px-5 items-center">
                  <span className="text-gray-400 text-xl">
                    Connect your social accounts to your <br /> workspace
                  </span>
                  <FaChevronRight className="text-blue-500 text-2xl" />
                </div>
              </div>

              <div className="hover:bg-gray-100 py-3 rounded-xl mt-3">
                <div className="flex justify-between w-full px-5 items-center">
                  <span className="text-gray-400 text-xl">
                    Reauthorization 101: How to reconnect your <br /> social
                    accounts in HeyOrca
                  </span>
                  <FaChevronRight className="text-blue-500 text-2xl" />
                </div>
              </div>

              <div className="hover:bg-gray-100 py-3 rounded-xl mt-3">
                <div className="flex justify-between w-full px-5 items-center">
                  <span className="text-gray-400 text-xl">
                    Getting started with HeyOrca
                  </span>
                  <FaChevronRight className="text-blue-500 text-2xl" />
                </div>
              </div>

              <div className="hover:bg-gray-100 py-3 rounded-xl mt-3">
                <div className="flex justify-between w-full px-5 items-center">
                  <span className="text-gray-400 text-xl">
                    Manage users and user roles
                  </span>
                  <FaChevronRight className="text-blue-500 text-2xl" />
                </div>
              </div>
            </div>

            <div className="bg-white flex items-center gap-3 rounded-xl mt-3 px-5 py-3">
              <IoCheckmarkCircle className="text-5xl text-green-600" />
              <div>
                <h2 className="text-black hover:text-blue-500 text-2xl font-semibold">
                  Status: All Systems Operational
                </h2>
                <p className="text-gray-400 text-xl">
                  Updated Apr 15, 14:26 NDT
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-10 items-center bg-white px-5 py-10 w-full shrink-0 border-t border-gray-100">
            <div className="flex items-center gap-2 text-blue-500">
              <BiSolidHomeSmile className="text-3xl" />
              <h1 className="text-2xl font-semibold">Home</h1>
            </div>
            <div className="flex items-center gap-2 text-gray-400 hover:text-blue-500">
              <BiSolidMessageAlt className="text-3xl" />
              <h1 className="text-2xl font-semibold">Messages</h1>
            </div>
            <div className="flex items-center gap-2 text-gray-400 hover:text-blue-500">
              <MdOutlineHelpOutline className="text-3xl" />
              <h1 className="text-2xl font-semibold">Help</h1>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Chatbox; 
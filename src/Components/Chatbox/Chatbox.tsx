import { useState } from "react";
import { BsChatRightTextFill } from "react-icons/bs";
import { IoHandLeftSharp } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";

const Chatbox = () => {
  const [open, setOpen] = useState(false);

  const avatars = [
  "https://i.pravatar.cc/150?img=1",
  "https://i.pravatar.cc/150?img=2",
  "https://i.pravatar.cc/150?img=3",
];

  return (
    <div>

      <div
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-50"
      >
        <span className="inline-flex items-center justify-center w-16 h-16 bg-blue-700 text-white rounded-full cursor-pointer hover:scale-110 duration-200">
          <BsChatRightTextFill className="text-3xl" />
        </span>
      </div>


      {open && (
        <div className="fixed bottom-28 right-6 w-140 h-160 bg-white shadow-xl rounded-4xl flex flex-col z-50 overflow-hidden py-5 px-5 bg-linear-to-b  from-blue-600  to-blue-200">
          <div className="fixed right-15 top-32 text-2xl text-white hover:bg-gray-500 w-13 h-13 flex items-center justify-center rounded-xl border-2 border-white">
            <button 
            onClick={() => setOpen(false)}>
              <RxCross1 className=""/>
              </button>
          </div>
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
          <span className="flex items-center gap-3 text-3xl text-white font-bold px-5">How can we help?</span>
        </div>
      )}
    </div>
  );
};

export default Chatbox;
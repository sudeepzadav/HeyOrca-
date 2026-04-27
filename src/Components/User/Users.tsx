import { FaCalendarAlt } from "react-icons/fa";
import { ImUsers } from "react-icons/im";
import { MdBarChart } from "react-icons/md";

const avatars = [
  "https://i.pravatar.cc/150?img=1",
  "https://i.pravatar.cc/150?img=2",
  "https://i.pravatar.cc/150?img=3",
  "https://i.pravatar.cc/150?img=4",
  "https://i.pravatar.cc/150?img=5",
  "https://i.pravatar.cc/150?img=6",
  "https://i.pravatar.cc/150?img=7",
  "https://i.pravatar.cc/150?img=8",
  "https://i.pravatar.cc/150?img=9",
];

const Users = () => {
  return (
    <div className="bg-gray-200 space-y-20">
      <div className="flex flex-col lg:flex-row px-20 gap-5 items-center justify-center">
        <span className="container">
          <ImUsers className="text-gray-700" />
          Social media managers
        </span>

        <span className="container">
          <FaCalendarAlt className="text-gray-700" />
          Marketing coordinators
        </span>

        <span className="container">🎯 Brand managers</span>

        <span className="container">
          <MdBarChart className="text-gray-700" />
          Future CMOs
        </span>
      </div>

      {/* ⭐ AVATAR STACK (ADDED HERE) */}
      <div className="flex items-center justify-center">
        <div className="flex items-center">
          <div className="flex -space-x-6">
            {avatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="user"
                className="w-20 h-20 rounded-full border-2 border-white object-cover"
              />
            ))}
            <div className=" w-20 h-20 rounded-full bg-linear-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
              +46K
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <div className="flex flex-col border border-black rounded-lg px-15 py-15 gap-5 shadow-[10px_10px_0px_0px_rgba(228,50,151)]">
          <h1 className="text-xl">
            This is why I love HeyOrca because it’s one of the first SMM <br />{" "}
            communities that I actually feel heard and fit into! :D
          </h1>

          <div className="flex items-center gap-5">
            <span className="border-0 rounded-full bg-gray-400 px-4 py-4 text-2xl font-bold text-gray-50 nmt-5">
              MS
            </span>
            <div>
              <h1 className="font-bold text-xl">Michael Smith</h1>
              <p className="text-base">Digital and Social Media Manager</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center pb-20">
        <button className="text-white font-bold text-2xl px-10 py-4 border border-black rounded-full hover:shadow-[4px_4px_0px_0px_rgba(0,0,1)] bg-linear-to-r from-purple-600 to-pink-500 cursor-pointer">
          Join HeyOrca's newsletter community
        </button>
      </div>
    </div>
  );
};

export default Users;

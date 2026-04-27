import { IoMdMailUnread } from "react-icons/io";
import { TiTick } from "react-icons/ti";

const Newsletter = () => {
  return (
    <div className="px-30 text-center">
      <div className="border rounded-4xl bg-linear-to-r from-purple-600 to-pink-500 flex flex-col items-center py-20 gap-10 mb-20">
        <span className="container w-fit">
          <IoMdMailUnread /> HeyOrca newsletter
        </span>
        <h1 className="text-3xl font-bold text-white">
          Daily social news and resources
        </h1>
        <p className="text-3xl font-xl text-white">
          Join 32,000 social media managers who start their day with curated
          social <br /> media news, trends, strategies, and HeyOrca tips.
        </p>
        <button className="border rounded-full bg-white text-xl px-20 py-2 cursor-pointer hover:shadow-[4px_4px_0px_0px_rgb(0,0,1)] duration-200">
          Yep - Sign me up!
        </button>

        <div className="flex text-3xl gap-15 text-white">
          <span className="flex items-center justify-center"><TiTick /> Trending audio</span>
          <span className="flex items-center justify-center"><TiTick /> Social updates</span>
          <span className="flex items-center justify-center"><TiTick /> HeyOrca tips</span>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;

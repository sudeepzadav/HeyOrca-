import { IoMdMailUnread } from "react-icons/io";

const Newsletter = () => {
  return (
    <div className="px-20 text-center">
      <div className="border rounded-2xl bg-linear-to-r from-purple-600 to-pink-500 flex flex-col items-center py-20 gap-10">
        <span className="container w-fit">
          <IoMdMailUnread /> HeyOrca newsletter
        </span>
        <h1 className="text-3xl font-bold text-white">
          Daily social news and resources
        </h1>
        <p className="text-3xl font-base text-white">
          Join 32,000 social media managers who start their day with curated
          social <br /> media news, trends, strategies, and HeyOrca tips.
        </p>
      </div>
    </div>
  );
};

export default Newsletter;

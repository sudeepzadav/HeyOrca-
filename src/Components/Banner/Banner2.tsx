import { BsFillChatFill } from "react-icons/bs";

const Banner2 = () => {

  return (
    <div>
      <div className="flex flex-col text-center items-center">
        <span className="bg-gray-400 flex items-center gap-5 px-8 text-xl py-2 rounded-2xl text-black font-semibold mb-5">
          <BsFillChatFill className="text-white" />
          Community love
        </span>
        <h1 className="text-5xl font-bold mb-10">
          Social Media Managers are talking
        </h1>
        <p className="text-3xl text-gray-600 mb-20">
          See what our community members are saying about being <br /> part of
          the Pod.
        </p>
      </div>

      {/* cards */}
      {/* <div className="grid md:grid-cols-3 gap-8 px-10">
        {posts.map((post) => (
          <div key={post.id} className="border rounded-xl p-5 shadow-md">
            <h3 className="font-semibold text-lg mb-2">{post.account}</h3>

            <p className="text-gray-600 mb-4">{post.text}</p>

            <div className="flex justify-between items-center text-gray-500">
              <span>{post.likes} likes</span>
            </div>

            <input
              type="text"
              placeholder="Add a comment..."
              className="mt-4 w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default Banner2;

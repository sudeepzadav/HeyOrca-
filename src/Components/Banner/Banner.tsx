import { cards, marketerCards, toolsCards } from "../../Constant/cards";

const Banner = () => {
  return (
    <div className="flex flex-col items-center py-20 sm:py-32 lg:py-40 px-4 text-center">
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
        Your path to marketing leadership
      </h1>

      <p className="text-base sm:text-base lg:text-2xl text-gray-500 py-6 sm:py-8 max-w-2xl">
        Join the community to level up from social media manager to strategic
        marketing leader.
      </p>

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-12">
        Up-to-date resources
      </h2>

      <div className="px-20 grid lg:grid-cols-3 gap-20 w-full hover:shadow-4 shadow-black">
        {cards.map((card) => (
          <div
            key={card.id}
            className=" rounded-3xl overflow-hidden shadow-lg bg-white transform hover:-translate-y-3 transition duration-300"
          >
            <div
              className={`h-40 flex items-center justify-center bg-linear-to-r ${card.gradient}`}
            >
              <div className="text-4xl bg-white/30 p-4 rounded-xl backdrop-blur">
                <card.icon />
              </div>
            </div>

            <div className="p-6 text-left pb-10">
              <span className="bg-blue-100 text-black text-sm px-4 py-1 rounded-full">
                {card.tag}
              </span>

              <h2 className="text-xl font-semibold mt-4">{card.title}</h2>

              <p className="text-gray-600 mt-2">{card.description}</p>

              <button className="mt-6 w-full text-xl bg-black text-white py-3 rounded-full font-medium cursor-pointer duration 200">
                {card.button}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-20">
        <h1 className="text-5xl font-bold">
          Connect with other marketers
        </h1>
      </div>

      <div className="px-20 grid lg:grid-cols-3 gap-20 w-full hover:shadow-4 shadow-black">
        {marketerCards.map((card) => (
          <div
            key={card.id}
            className=" rounded-3xl overflow-hidden shadow-lg bg-white transform hover:-translate-y-3 transition duration-300"
          >
            <div
              className={`h-40 flex items-center justify-center bg-linear-to-r ${card.gradient}`}
            >
              <div className="text-4xl bg-white/30 p-4 rounded-xl backdrop-blur">
                <card.icon />
              </div>
            </div>

            <div className="p-6 text-left pb-10">
              <span className="bg-blue-100 text-black text-sm px-4 py-1 rounded-full">
                {card.tag}
              </span>

              <h2 className="text-xl font-semibold mt-4">{card.title}</h2>

              <p className="text-gray-600 mt-2">{card.description}</p>

              <button className="mt-6 w-full text-xl bg-black text-white py-3 rounded-full font-medium cursor-pointer duration 200">
                {card.button}
              </button>
            </div>
          </div>
        ))}
      </div>

      <h1 className="text-5xl font-bold py-20">
        The best tools for your day to day
      </h1>

      <div className="px-20 grid lg:grid-cols-3 gap-20 w-full h-80vh mb-50 hover:shadow-10 shadow-black">
        { toolsCards.map((card) => (
          <div
            key={card.id}
            className=" rounded-3xl overflow-hidden shadow-lg bg-white transform hover:-translate-y-3 transition duration-300"
          >
            <div
              className={`h-40 flex items-center justify-center bg-linear-to-r ${card.gradient}`}
            >
              <div className="text-4xl bg-white/30 p-4 rounded-xl backdrop-blur">
                <card.icon />
              </div>
            </div>

            <div className="p-6 text-left pb-10">
              <span className="bg-blue-100 text-black text-sm px-4 py-1 rounded-full">
                {card.tag}
              </span>

              <h2 className="text-xl font-semibold mt-4">{card.title}</h2>

              <p className="text-gray-600 mt-2">{card.description}</p>

              <button className="mt-6 w-full text-xl bg-black text-white py-3 rounded-full font-medium cursor-pointer duration 200">
                {card.button}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Banner;

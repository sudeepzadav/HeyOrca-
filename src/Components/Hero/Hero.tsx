
const marqueeText = "The future of marketing is community";

const Hero = () => {


  return (
    <div className="min-h-screen bg-gray-200 flex flex-col font-serif">
      <div className="flex flex-col items-center justify-center px-6 py-12 mt-20 mb-20 text-center">

        <div className="inline-flex items-center gap-2 bg-gray-400 border border-purple-200 rounded-full px-10 py-2 mb-5 shadow-sm backdrop-blur">
          <span className="text-lg">🐳</span>
          <span className="text-black text-base font-semibold">
            Whalecome to HeyOrca's Community aka the Pod
          </span>
        </div>


        <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900  tracking-tight max-w-4xl">
          Turning social media managers into
          <br />
          <span className="bg-linear-to-r from-purple-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
            CMOs of the future
          </span>
        </h1>
      </div>

      {/* MARQUEE */}
      <div className="w-full lg:h-25 flex items-center overflow-hidden bg-linear-to-r from-purple-600 to-pink-500 py-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(12)].map((_, i) => (
            <span
              key={i}
              className="text-white text-lg md:text-3xl font-medium mx-10 shrink-0"
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>

      {/* ANIMATION */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 50s linear infinite;
        }
      `}</style>

      <h1 className="text-3xl text-center text-gray-700 mt-20 mb-20">
        HeyOrca is more than a social media management tool for teams and <br />
        agencies. We're a community (which we call the Pod) for social media
        marketers and aspiring <br />
        marketing leaders. Join 46,000+ marketers who use HeyOrca to <br />
        master advanced strategies and build executive-level skills.
      </h1>
    </div>
  );
};

export default Hero;

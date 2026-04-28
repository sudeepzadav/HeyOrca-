import { Company, CompareUs, Integrations, Legal, Platform, Resources, SocialLinks, Solutions, Support } from "../../Constant/Footer";
import { Logo } from "../../Constant/image";

const Footer = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-16 py-10">

        <div className="flex justify-center md:justify-start">
          <img src={Logo} alt="logo" className="md:w-50 w-30 h-15 cursor-pointer" />
        </div>


        <div className="md:col-span-2 grid grid-cols-2 :grid-cols-4 lg:grid-cols-4 gap-6">
          <ul>
            <h2 className="text-2xl text-gray-400 pb-10"  >Solutions</h2>
            {Solutions.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul>   

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10"  >Platform</h2>
            {Platform.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul>     

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10"  >Integrations</h2>
            {Integrations.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul>     

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10">Resources</h2>
            {Resources.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul> 

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10">Company</h2>
            {Company.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul> 

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10">Compare Us</h2>
            {CompareUs.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul> 

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10">Support</h2>
            {Support.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul> 

          <ul>
            <h2 className="text-2xl text-gray-400 pb-10">Legal</h2>
            {Legal.map((item) => (
              <li
                key={item.id}
                className="mb-1 text-black hover:text-gray-600 cursor-pointer text-base"
              >
                {item.name}
              </li>
            ))}
          </ul>       
        </div>
      </div>

      {/* Bottom */}
      <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-500 px- md:px-16 py-5 gap-4">
        <div className="text-gray-400 text-sm text-center md:text-left">
          &copy; 2026 HeyOrca.
        </div>

        <ul className="flex gap-5">
          {SocialLinks.map((item) => (
            <li
              key={item.id}
              className="text-xl cursor-pointer duration-150 hover:text-gray-400"
            >
              <item.icon />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Footer;

 
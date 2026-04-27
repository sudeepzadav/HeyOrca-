import { SocialLinks } from "../../Constant/Footer"
import { Logo } from "../../Constant/image"

const Footer = () => {
  return (
    <>
    <div className="grid grid-cols-6">
      <div className="col-span-2 flex  justify-center">
        <img src={Logo} alt="" className="w-50 cursor-pointer"/>
      </div>

      <div className="cols-span-4">

      </div>
    </div>
    <div className="flex border-t border-gray-500 justify-between px-30 py-5">
        <div className="text-gray-400 h-20 ">
            &copy; 2026 HeyOrca.
        </div>
        <div className="">
            <ul className="flex gap-5">
                {SocialLinks.map((item)=>(
                    <li key={item.id}
                    className="text-black text-xl cursor-pointer duration-150 hover:text-gray-400"><item.icon /></li>
            ))}
            </ul>
        </div>
    </div>
    </>
  )
}

export default Footer

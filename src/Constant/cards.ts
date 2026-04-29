import { BsEmojiHeartEyes, BsFillCameraReelsFill, BsTicketPerforatedFill } from "react-icons/bs";
import { CiKeyboard } from "react-icons/ci";
import { FaMicrophoneAlt } from "react-icons/fa";
import { FcGraduationCap } from "react-icons/fc";
import { IoIosMailUnread, IoIosMan } from "react-icons/io";
import { MdInsertChart } from "react-icons/md";

export const cards = [
  {
    id: 1,
    tag: "Daily updates",
    title: "Daily Newsletter",
    description: "Social trends, platform updates, and strategies",
    button: "Subscribe",
    gradient: "from-emerald-400 to-blue-500",
    icon: IoIosMailUnread,
  },
  {
    id: 2,
    tag: "Weekly sessions",
    title: "HeyOrca Webinars",
    description: "Live sessions with industry leaders",
    button: "Register",
    gradient: "from-purple-500 to-blue-500",
    icon: BsFillCameraReelsFill,
  },
  {
    id: 3,
    tag: "Certifications",
    title: "HeyOrca Academy",
    description: "Get certified in community and the HeyOrca app",
    button: "Get certified",
    gradient: "from-fuchsia-500 to-pink-500",
    icon: FcGraduationCap,
  },
  {
    id: 4,
    tag: "Weekly leadership content",
    title: "CMO Files Newsletter",
    description: "Weekly notes from our CEO Joe for other leaders",
    button: "Subscribe",
    gradient: "from-green-400 to-purple-500",
    icon: MdInsertChart,
  },
  {
    id: 5,
    tag: "Free resources",
    title: "HeyOrca Blog",
    description: "Up-to-date resources to help grow your online communities",
    button: "Start learning",
    gradient: "from-pink-500 to-orange-400",
    icon: CiKeyboard,
  },
  {
    id: 6,
    tag: "Weekly trends",
    title: "Trending audio",
    description: "Weekly trends to use for your accounts",
    button: "Take advantage",
    gradient: "from-emerald-400 to-blue-500",
    icon: FaMicrophoneAlt,
  },
];


export const marketerCards = [
  {
    id: 1,
    tag: "Daily updates",
    title: "Daily Newsletter",
    description: "Social trends, platform updates, and strategies",
    button: "Find enevts",
    gradient: "from-emerald-400 to-blue-500",
    icon: BsTicketPerforatedFill,
  },
  {
    id: 2,
    tag: "Weekly sessions",
    title: "HeyOrca Webinars",
    description: "Live sessions with industry leaders",
    button: "Join the group",
    gradient: "from-purple-500 to-blue-500",
    icon: IoIosMan,
  },
  {
    id: 3,
    tag: "Certifications",
    title: "HeyOrca Academy",
    description: "Get certified in community and the HeyOrca app",
    button: "Request to join",
    gradient: "from-fuchsia-500 to-pink-500",
    icon: BsEmojiHeartEyes,
  },
];


export const toolsCards = [
  {
    id: 1,
    tag: "Daily updates",
    title: "Daily Newsletter",
    description: "Social trends, platform updates, and strategies",
    button: "Try for free",
    gradient: "from-pink-500 to-yellow-500",
    icon: BsTicketPerforatedFill,
  },
];
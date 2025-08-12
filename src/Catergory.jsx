import { FaBorderAll } from "react-icons/fa";
import { TiThSmallOutline } from "react-icons/ti";
import { LuSoup } from "react-icons/lu";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { CiBowlNoodles } from "react-icons/ci";
import { CiPizza } from "react-icons/ci";
import { PiHamburgerBold} from "react-icons/pi";

export const categories = [
    { id: 0,
     name: "All",
      image: <FaBorderAll /> 
    },
    { id: 1,
     name: "Breakfast",
      image: <TiThSmallOutline /> 
    },
    { id: 2,
     name: "Soups",
      image: <LuSoup/> 
    },
    { id: 3,
     name: "Pasta",
      image: <MdOutlineFreeBreakfast/> 
    },
    { id: 4,
     name: "Main Course",
      image: <CiBowlNoodles/>
    },
    { id: 5,
     name: "Pizza",
      image: <CiPizza/>
    },
    { id: 6,
     name: "Burger",
      image: <PiHamburgerBold/>
    },
];

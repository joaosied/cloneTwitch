import { FiMoreVertical } from "react-icons/fi";
import { CgCrown } from "react-icons/cg";
import { VscMailRead } from "react-icons/vsc";
import { BiMessageAlt, BiUser } from "react-icons/bi";
import { TbDiamonds } from "react-icons/tb";
import { Search } from "lucide-react";
import { RiBatteryChargeLine} from "react-icons/ri";

export function NavBar(){
return(
    <nav className=" bg-zinc-900 w-full h-14 flex justify-between items-center border-b border-black shadow-md z-10 fixed top-0 ">
    <div className=" flex justify-around items-center w-2/12">
      <div className=" logoTwitch w-8 h-8 "></div>
      <p className=" text-zinc-100 text-lg font-semibold">Seguindo</p>
      <p className=" text-zinc-100 text-lg font-semibold">Procurar</p>
      <FiMoreVertical className=" text-zinc-100 font-bold" size={20} />
    </div>

    <div className=" flex items-center justify-center w-4/12 h-10">
      <div className=" w-6/12 flex items-center justify-between border border-zinc-500 h-8 rounded-l-md ">
        <p className=" ml-2 text-zinc-400 font-semibold">Buscar</p>
      </div>
      <div className=" w-8 bg-zinc-700 h-8 flex items-center justify-center border border-none rounded-r-lg ">
        <Search className=" text-zinc-100" size={20} />
      </div>
    </div>

    <div className=" flex items-center justify-around w-3/12">
      <div className=" flex items-center justify-around w-5/12">
        <CgCrown className=" text-zinc-100" size={22} />
        <VscMailRead className=" text-zinc-100" size={20} />
        <BiMessageAlt className=" text-zinc-100" size={20} />
        <TbDiamonds className=" text-zinc-100" size={20} />
      </div>

      <div className=" flex items-center justify-center w-5/12 h-8 gap-2 border border-none rounded-sm bg-zinc-700">
        <RiBatteryChargeLine className=" text-zinc-100" size={20} />
        <p className=" text-zinc-100 text-sm font-semibold">
          Assista sem anúncios
        </p>
      </div>

      <div className=" bg-cyan-300 w-8 h-8 rounded-full flex items-center justify-center">
        <BiUser size={25} />
      </div>
    </div>
  </nav>
)
}
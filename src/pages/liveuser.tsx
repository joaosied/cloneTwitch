import { NavBar } from "@/components/NavBar";
import { SideBar } from "@/components/SideBar";
import {
  MdOutlineAddReaction,
  MdOutlinePersonOutline,
  MdOutlinePeopleAlt,
} from "react-icons/md";
import {
  AiOutlineHeart,
  AiOutlineStar,
  AiFillInfoCircle,
} from "react-icons/ai";
import { RiArrowDownSLine } from "react-icons/ri";
import { FiShare } from "react-icons/fi";
import {
  BsThreeDotsVertical,
  BsGearFill,
  BsLightningCharge,
  BsCircle,
} from "react-icons/bs";
import { TbArrowBarRight, TbDiamonds } from "react-icons/tb";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { HiOutlineEmojiHappy } from "react-icons/hi";

export default function LiveUser() {
  return (
    <div>
      <NavBar />

      <main className="flex flex-1 w-full h-full py-14 bg-zinc-900">
        <SideBar />
        <div className=" ml-64 w-9/12 h-screen flex flex-col bg-zinc-950">
          <div className=" w-full h-4/5 bg-yellow-500"></div>
          <div className=" w-full h-auto flex flex-col justify-around">
            <div className=" w-auto h-24 flex justify-between items-center">
              <div className=" w-7/12 h-full flex items-end justify-start gap-2">
                <div className=" ml-4 w-20 h-20 bg-zinc-300 rounded-full flex "></div>
                <div className=" w-10/12 h-20 flex flex-col justify-between items-start ">
                  <h1 className=" text-lg font-semibold text-zinc-50">
                    Username
                  </h1>

                  <h2 className=" text-sm font-semibold text-zinc-50">
                    LIVE TITLE
                  </h2>

                  <div className=" w-28 h-auto flex gap-2">
                    <h3 className=" text-sm text-purple-400">Minecraft</h3>

                    <div className=" w-auto h-5 rounded-full bg-zinc-800">
                      <p className=" px-3 text-center text-sm font-semibold text-zinc-400">
                        Brasil
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className=" w-3/12 h-16 flex flex-col justify-between items-start mr-28 ">
                <div className=" w-full h-auto flex justify-around ">
                  <div className=" w-auto h-auto flex items-center gap-1 mr-3">
                    <MdOutlineAddReaction
                      className=" text-purple-400"
                      size={20}
                    />
                    <h5 className=" text-sm text-purple-400 font-semibold">
                      Reagir
                    </h5>
                  </div>

                  <div className=" w-24 h-8 flex items-center justify-center gap-1 rounded-md bg-purple-500">
                    <AiOutlineHeart className=" text-zinc-50 " size={20} />
                    <h5 className=" text-sm text-zinc-50 font-semibold">
                      Seguir
                    </h5>
                  </div>

                  <div className=" w-36 h-8 flex items-center justify-evenly rounded-md bg-zinc-800">
                    <AiOutlineStar className=" text-zinc-50 " size={20} />
                    <h5 className=" text-sm text-zinc-50 font-semibold">
                      Inscrever-se
                    </h5>
                    <RiArrowDownSLine className=" text-zinc-50 " size={20} />
                  </div>
                </div>

                <div className=" w-full h-20 flex justify-end">
                  <div className=" w-64 h-14 flex items-center justify-around">
                    <div className=" w-32 h-full flex items-center justify-around">
                      <div className=" w-32 h-auto flex items-center">
                        <MdOutlinePersonOutline
                          className=" text-rose-400"
                          size={25}
                        />
                        <p className=" text-sm text-rose-400 font-semibold">
                          999.999
                        </p>
                      </div>
                      <div className=" w-10 h-auto">
                        <p className=" text-sm text-zinc-50 ">999:59:59</p>
                      </div>
                    </div>

                    <div className=" w-12 flex justify-between ">
                      <FiShare className=" text-zinc-50" size={20} />

                      <BsThreeDotsVertical className="text-zinc-50" size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <aside className=" flex flex-col items-center justify-evenly w-80 bg-zinc-900 h-screen fixed right-0">
          <div className=" w-full h-24 flex flex-col ">
            <div className=" px-3 w-full h-12 flex items-center justify-between border-b border-zinc-700">
              <TbArrowBarRight size={20} className=" text-zinc-50" />

              <h2 className=" text-sm font-semibold text-zinc-100">
                CHAT DA TRANSMISSÃO
              </h2>

              <MdOutlinePeopleAlt size={20} className=" text-zinc-50" />
            </div>
            <div className=" px-1 w-full h-16 flex justify-between items-center border-b border-zinc-700">
              <IoIosArrowBack className=" text-zinc-50" size={20} />

              <div className=" w-10/12 h-full flex justify-evenly items-center">
                <div className=" w-5/12 h-full flex gap-1 items-center">
                  <div className=" w-8 h-8 giftIcon"></div>
                  <div className=" flex flex-col">
                    <h2 className=" text-sm text-zinc-100 font-semibold">
                      Nickname
                    </h2>
                    <div className=" flex gap-1">
                      <div className=" w-4 h-4 giftIcon"></div>
                      <div className=" text-sm font-semibold text-zinc-400">
                        9999
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" w-7/12 h-12 flex flex-col items-center ">
                  <div className=" w-full h-3/6 px-1 flex items-center justify-around">
                    <div className=" w-4 h-4 giftIcon"></div>
                    <h3 className=" text-sm text-zinc-100 font-semibold">
                      Nickname
                    </h3>
                    <div className=" w-3 h-3 giftIcon"></div>
                    <div className=" text-sm font-semibold text-zinc-400">
                      9999
                    </div>
                  </div>

                  <div className=" w-full h-3/6 px-1 flex items-center justify-around">
                    <div className=" w-4 h-4 giftIcon"></div>
                    <h3 className=" text-sm text-zinc-100 font-semibold">
                      Nickname
                    </h3>
                    <div className=" w-3 h-3 giftIcon"></div>
                    <div className=" text-sm font-semibold text-zinc-400">
                      9999
                    </div>
                  </div>
                </div>
              </div>

              <IoIosArrowForward className=" text-zinc-50" size={20} />
            </div>
          </div>
          <div className=" w-full h-full ">
            <div className=" w-full h-4/5 "></div>
            <div className=" w-full h-1/5 flex flex-col items-center">
              <div className=" w-72 h-8 border border-zinc-600 bg-zinc-800 rounded-md">
                <div className=" w-6/12 h-full flex items-center px-2 gap-2">
                  <AiFillInfoCircle className=" text-zinc-400" />
                  <h4 className=" text-sm text-zinc-400 font-semibold ">
                    Modo lento
                  </h4>
                </div>
              </div>
              <div className=" w-72 h-10 border border-zinc-500 rounded-sm flex justify-around items-center">
                <div className=" giftIcon w-4 h-4"></div>
                <p className=" text-sm text-zinc-400 font-semibold">
                  Envie uma mensagem
                </p>

                <div className=" w-3/12 h-full flex justify-around items-center">
                  <TbDiamonds className=" text-zinc-100" size={18} />
                  <BsLightningCharge className=" text-zinc-100" size={18} />
                  <HiOutlineEmojiHappy className=" text-zinc-100" size={18} />
                </div>
              </div>

              <div className=" w-72 h-10 flex justify-center items-center ">
                <div className=" w-6/12 h-full flex items-center gap-1 ">
                  <BsCircle size={18} className=" text-purple-500" />
                  <p className=" text-zinc-400 text-sm font-semibold">
                    999,9 mil
                  </p>
                </div>
                <div className=" w-6/12 h-full flex gap-2 items-center justify-end">
                  <BsGearFill size={16} className=" text-zinc-100" />
                  <div className=" w-12 h-8 bg-purple-600 flex items-center justify-center rounded-sm">
                    <p className=" text-sm font-semibold text-zinc-100">Chat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

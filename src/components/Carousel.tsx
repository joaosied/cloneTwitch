import {
  BsPlayFill,
  BsFillVolumeOffFill,
  BsFillGearFill,
} from "react-icons/bs";
import { BiFullscreen } from "react-icons/bi";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

export function Carousel() {
  return (
    <div className=" w-12/12 h-96 flex">
      <div className=" bgLeft w-2/12 flex items-center justify-end h-80 bg-no-repeat bg-cover bg">
        <div className=" w-10 h-10 flex items-center justify-center rounded-md bg-zinc-950">
          <IoIosArrowBack className=" text-zinc-100" size={20} />
        </div>
      </div>

      <div className=" bgCards w-8/12 h-80 flex justify-center items-center ">
        <div className=" imgCard w-6/12 h-72 flex flex-col justify-between shadow-xl">
          <div className=" w-full h-8 flex items-center justify-between">
            <div className=" w-16 h-4 ml-2 flex items-center justify-center bg-red-600 rounded-sm">
              <p className=" text-sm font-semibold text-zinc-100"> AO VIVO </p>
            </div>

            <div className=" w-16 h-4 mr-2 flex items-center justify-center bg-red-600 rounded-sm">
              <p className=" text-sm font-semibold text-zinc-100"> AO VIVO </p>
            </div>
          </div>

          <div className=" w-full h-8 flex justify-between items-center">
            <div className=" w-20 h-full flex justify-center">
              <BsPlayFill className=" text-zinc-100" size={25} />
              <BsFillVolumeOffFill className=" text-zinc-100" size={25} />
            </div>

            <div className=" w-20 gap-2 h-full flex justify-center">
              <BsFillGearFill className=" text-zinc-100" size={19} />
              <BiFullscreen className=" text-zinc-100" size={20} />
            </div>
          </div>
        </div>
        <div className=" w-56 h-72 bg-zinc-900">
          <div className=" w-full h-16 flex items-center justify-around">
            <div className=" w-12 h-12 rounded-full bg-zinc-200"></div>
            <div className=" w-36 h-12 flex flex-col">
              <h1 className=" text-sm font-semibold text-purple-400">Gaules</h1>
              <h2 className=" text-sm text-purple-400">Counter-Strike</h2>
              <p className="text-sm text-zinc-100">192 espectadores</p>
            </div>
          </div>
          <div className=" w-40 h-12 px-2 flex gap-1 justify-start items-center">
            <div className=" w-auto h-5 rounded-full bg-zinc-800">
              <p className=" px-3 text-center text-sm font-semibold text-zinc-400">
                Português
              </p>
            </div>

            <div className=" w-auto h-5 rounded-full bg-zinc-800">
              <p className=" px-3 text-center text-sm font-semibold text-zinc-400">
                Brasil
              </p>
            </div>
          </div>
          <div className=" w-full ">
          <p className=" text-zinc-100 text-sm ml-2">
            Bem-vindos a Twitch, onde você encontra os seus streamers favoritos
            ao vivo. Clique aqui e venha curtir com a gente!
          </p>
        </div>
        </div>
      </div>

      <div className=" bgRight w-2/12 flex items-center justify-start h-80 bg-no-repeat bg-cover bg-right">
        <div className=" w-10 h-10 flex items-center justify-center rounded-md bg-zinc-950">
          <IoIosArrowForward className=" text-zinc-100" size={20} />
        </div>
      </div>
    </div>
  );
}

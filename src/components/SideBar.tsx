import { RiArrowUpDownFill } from "react-icons/ri";
import { BsArrowBarLeft } from "react-icons/bs";
import { NavLive } from "../components/NavLive";

export function SideBar() {
  return (
    <aside className=" flex flex-col items-center justify-evenly w-64 bg-zinc-900 h-screen fixed left-0">
      <div className=" h-full overflow-y-auto">
        <div>
          <div className=" w-56 h-12 flex items-center justify-between">
            <h1 className=" text-lg font-semibold text-zinc-100">Para você</h1>
            <div className=" w-6 h-6 flex justify-center items-center rounded-sm hover:bg-zinc-700">
            <BsArrowBarLeft className=" text-zinc-100 font-bold" size={20} />
            </div>
          </div>
          <div className=" w-56 h-auto flex justify-between hover:bg-zinc-700">
            <div className=" w-8/12 h-16">
              <h2 className=" text-sm font-semibold text-zinc-100">
                CANAIS SEGUIDOS
              </h2>
              <p className=" text-sm text-zinc-300">
                Espectadores (ordem decrescente)
              </p>
            </div>
            <div className=" w-4/12 h-auto flex flex-col justify-center items-end">
              <RiArrowUpDownFill className=" text-zinc-100" size={20} />
            </div>
          </div>

          <nav className=" flex flex-col w-56 h-full py-2">
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <p className=" py-2 text-xs text-purple-400 hover:underline hover:text-purple-500">
              Mostrar mais
            </p>
          </nav>
        </div>

        <div className=" w-56 h-96 py-2 ">
          <h2 className=" text-sm font-semibold text-zinc-100">
            CANAIS RECOMENDADOS
          </h2>
          <nav className=" flex flex-col w-56 h-auto py-2">
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <NavLive />
            <p className=" text-xs text-purple-400 hover:underline hover:text-purple-500">
              Mostrar mais
            </p>
          </nav>
        </div>
      </div>
    </aside>
  );
}

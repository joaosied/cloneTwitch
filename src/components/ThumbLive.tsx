import { BsThreeDotsVertical } from "react-icons/bs";


export function ThumbLive() {
  return (
    <div className="flex gap-2 flex-col justify-around align-center px-2">

      <a href="/liveuser">
        <div className="imgCard w-72 h-44 hover:-translate-y-1 hover:translate-x-1 hover:border-blue-500 hover:border-b-4 hover:border-l-4">
          <div className="w-full h-full flex flex-col justify-between items-start py-2">
            <div className="w-16 h-4 ml-2 flex items-center justify-center bg-red-600 rounded-sm">
              <p className="text-sm font-semibold text-zinc-100">AO VIVO</p>
            </div>

            <div className="w-auto h-5 ml-2 flex items-center justify-center bg-zinc-950 opacity-80 rounded-sm">
              <p className="p-2 text-xs text-zinc-50">33,4 mil espectadores</p>
            </div>
          </div>
        </div>
      </a>

      <div className="w-72 h-24 gap-1 flex justify-between">
        <div className="imgPerfil w-10 h-10 rounded-full"></div>
        <div className="flex flex-col items-start w-60 h-24">
          <h1 className="text-zinc-100 font-semibold text-base">
            Lobby da Tristeza! Sorteio Siga...
          </h1>
          <p className="text-zinc-400 text-sm">Gaules</p>
          <p className="text-zinc-400 text-sm">
            Counter-Strike: Global Offensive
          </p>
          <div className="w-40 h-12 flex gap-1 justify-start items-center">
            <div className="w-auto h-5 rounded-full bg-zinc-800">
              <p className="px-3 text-center text-sm font-semibold text-zinc-400">
                fps
              </p>
            </div>

            <div className="w-auto h-5 rounded-full bg-zinc-800">
              <p className="px-3 text-center text-sm font-semibold text-zinc-400">
                Português
              </p>
            </div>

            <div className="w-auto h-5 rounded-full bg-zinc-800">
              <p className="px-3 text-center text-sm font-semibold text-zinc-400">
                Brasil
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center w-6 h-6">
          <BsThreeDotsVertical className="text-zinc-100" />
        </div>
      </div>
    </div>
  );
}

import { BsThreeDotsVertical } from "react-icons/bs";

export function ThumbCategory() {
  return (
      <div className="w-full h-auto flex gap-2 flex-col justify-around items-center px-1">
        <div className="imgCateg w-36 h-52 hover:-translate-y-1 hover:translate-x-1 hover:border-blue-500 hover:border-b-4 hover:border-l-4"></div>
        <div className="w-36 h-24 gap-1 flex justify-between">
          <div className="flex flex-col items-start w-32 h-24">
            <h1 className="text-zinc-100 font-semibold text-base">Minecraft</h1>
            <p className="text-zinc-400 text-sm">117,7 mil espectadores</p>
            <div className="w-40 h-8 flex gap-1 justify-start items-center">
              <div className="w-auto h-5 rounded-full bg-zinc-800">
                <p className="px-3 text-center text-sm font-semibold text-zinc-400">
                  Simulação
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center w-4 h-6 ">
            <BsThreeDotsVertical className="text-zinc-100" />
          </div>
        </div>
      </div>
  );
}

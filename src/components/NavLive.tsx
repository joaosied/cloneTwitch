export function NavLive() {
  return (

      <div className=" flex hover:bg-zinc-700">
        <div className=" w-2/12 h-auto flex items-center ">
          <div className=" w-8 h-8 rounded-full imgPerfil"></div>
        </div>

        <div className=" w-6/12 px-2">
          <h1 className=" text-md font-semibold text-zinc-100">aspaszin</h1>
          <h2 className=" text-sm text-zinc-400">VALORANT</h2>
        </div>

        <div className=" w-4/12 flex justify-evenly items-center">
          <div className=" w-2 h-2 bg-red-700 rounded-full"></div>
          <p className=" text-sm text-zinc-400">11,4 mil</p>
        </div>
      </div>
  );
}

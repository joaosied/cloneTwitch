import { ThumbLive } from "@/components/ThumbLive";
import { ShowMore } from "@/components/ShowMore";

export function ChannelRow (){
    return(
        <div>
        <h1 className=" px-2 text-start flex items-end gap-1 text-lg text-zinc-100 font-semibold">
          <a
            className=" text-purple-300 hover:underline hover:text-purple-400"
            href=""
          >
            Canais ao vivo
          </a>
          que achamos que você vai gostar
        </h1>
        <div className=" flex ">
          <ThumbLive />
          <ThumbLive />
          <ThumbLive />
          <ThumbLive />
          <ThumbLive />
        </div>
        {/* <ShowMore /> */}
      </div>
    )
}
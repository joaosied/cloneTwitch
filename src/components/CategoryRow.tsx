import { ThumbCategory } from "@/components/ThumbCategory";
import { ShowMore } from "@/components/ShowMore";

export function CategoryRow (){
    return(
        <div>
        <h1 className=" px-1 text-start flex items-end gap-1 text-lg text-zinc-100 font-semibold">
          <a
            className=" text-purple-300 hover:underline hover:text-purple-400"
            href=""
          >
            Categorias
          </a>
          que achamos que você vai gostar
        </h1>
        <div className=" flex ">
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        <ThumbCategory/>
        </div>
        {/* <ShowMore /> */}
      </div>
    )
}
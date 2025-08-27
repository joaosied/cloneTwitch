import { NavBar } from "@/components/NavBar";
import { SideBar } from "@/components/SideBar";
import { Carousel } from "@/components/Carousel";
import { ChannelRow } from "@/components/ChannelRow";
import { CategoryRow } from "@/components/CategoryRow";

export default function Home() {
  return (
    <div className=" flex flex-col h-full  bg-zinc-950">
      <NavBar />

      <main className="flex flex-1 w-full h-auto py-14">
        <SideBar />

        <div className=" w-11/12 ml-64">
          <Carousel />

          <div className=" w-full h-auto flex flex-col gap-16 justify-around items-center px-8">
            <ChannelRow />

            <ChannelRow />

           <CategoryRow/>
          </div>
        </div>
      </main>
    </div>
  );
}

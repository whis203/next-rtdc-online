"use client";
import Login from "../components/login";
import Navbar from "../components/navbar";
import Recommend from "../components/recommend";

export default function DienDanPage() {
  return (
    <>
      <div className="">
        <div className="flex gap-2">
          <img width={13} height={10} src="/18-1.png" alt="" />
          <p className="text-[10px]">
            Chơi quá 180 phút một ngày sẽ ảnh hưởng xấu đến sức khỏe.
          </p>
        </div>
        <section>
          <div className=" flex flex-col justify-between items-center w-full rounded-t-2xl bg-[url('/banner.jpg')] bg-cover bg-center">
            <Navbar />
            <img
              style={{ filter: "drop-shadow(3px 3px 2px white)" }}
              src="/LOGOdragon.png"
              alt=""
              width={250}
              className="py-16"
            />
            <Login />
          </div>
        </section>
        <section className="relative">
          <img
            className="absolute left-1/2 -top-10 z-10 -translate-x-1/2"
            src="/tintucdiendan.png"
            alt=""
            width={300}
          />
          <Recommend />
        </section>
      </div>
    </>
  );
}

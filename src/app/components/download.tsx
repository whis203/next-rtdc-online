import Link from "next/link";
import React from "react";
import Menu from "./menu";
import SearchBar from "./searchBar";
import NavIcon from "./navIcon";

const Download = () => {
  return (
    <>
      <div className="pb-10 flex justify-center items-center gap-10 flex-wrap ">
        <img className="hover-zoom" src="/PC.png" alt="" width={200} />
        <img className="hover-zoom" src="/APK.png" alt="" width={200} />
        <img className="hover-zoom" src="/IOS.png" alt="" width={200} />
      </div>
    </>
  );
};

export default Download;

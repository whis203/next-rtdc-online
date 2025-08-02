import Link from "next/link";
import React from "react";
import Menu from "./menu";
import SearchBar from "./searchBar";
import NavIcon from "./navIcon";

const Navbar = () => {
  return (
    <>
      <div className="pt-10 flex justify-center items-center gap-5 flex-wrap">
        <Link href="/">
          <img className="hover-zoom" src="/trangchu.png" alt="" width={130} />
        </Link>
        <Link
          target="_blank"
          href="https://www.facebook.com/profile.php?id=61558144204912"
        >
          <img className="hover-zoom" src="/fanpage.png" alt="" width={130} />
        </Link>
        <Link href="/diendan">
          <img className="hover-zoom" src="/diendan.png" alt="" width={130} />
        </Link>
        <Link href="/community">
          <img className="hover-zoom" src="/community.png" alt="" width={130} />
        </Link>
        <Link href="/recharge">
          <img className="hover-zoom" src="/naptien.png" alt="" width={130} />
        </Link>
      </div>
    </>
  );
};

export default Navbar;

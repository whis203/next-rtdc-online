import Link from "next/link";
import React from "react";
import Menu from "./menu";
import SearchBar from "./searchBar";
import NavIcon from "./navIcon";

const Login = () => {
  return (
    <>
      <div className="pb-10 flex justify-center items-center gap-10 flex-wrap ">
        <Link href="/register">
          <img className="hover-zoom" src="/dangki.png" alt="" width={200} />
        </Link>
        <Link href="/login">
          <img className="hover-zoom" src="/dangnhap.png" alt="" width={200} />
        </Link>
      </div>
    </>
  );
};

export default Login;

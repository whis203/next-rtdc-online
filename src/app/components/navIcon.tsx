"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CartModel from "./cartModel";

const navIcon = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const isLoggedIn = useState(false);
  const router = useRouter();
  const handleOpenProfile = () => {
    if (!isLoggedIn) {
      router.push("/login");
    }
    setIsProfileOpen((prev) => !prev);
  };
  return (
    <div className="flex items-center gap-4 xl:gap-6 relative ">
      <img
        src="profile.png"
        alt=""
        width={22}
        height={22}
        className="cursor-pointer"
        onClick={handleOpenProfile}
      />
      {isProfileOpen && (
        <div className="absolute p-4 top-12 left-0 rounded-md text-sm shadow-[0_3px_10px_rgb(0,0,0,0.2)] z-20">
          <Link href="">Profile</Link>
          <div className="mt-2 cursor-pointer ">Log Out</div>
        </div>
      )}
      <img
        src="notification.png"
        alt=""
        width={22}
        height={22}
        className="cursor-pointer"
      />
      <div className="relative">
        <img
          src="cart.png"
          alt=""
          width={22}
          height={22}
          className="cursor-pointer"
          onClick={() => setIsCartOpen((prev) => !prev)}
        />
        <div className="absolute rounded-full text-white bg-red-400 text-sm flex items-center justify-center w-6 h-6 -top-4 -right-4">
          2
        </div>
      </div>
      {isCartOpen && <CartModel></CartModel>}
    </div>
  );
};

export default navIcon;

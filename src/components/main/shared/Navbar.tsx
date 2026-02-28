"use client";

import Image from "next/image";
import logo from "../../../../public/images/logo.png";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <div className="container mx-auto px-5 flex items-center justify-between py-5">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <Image src={logo} alt="logo" />
          <h3 className="text-2xl font-bold text-gray-600">QuickHire</h3>
        </div>

        <div className="hidden md:block">
          <ul className="flex gap-4">
            <li className="text-sm font-semibold text-gray-600">
              <a href="#">Find Jobs</a>
            </li>
            <li className="text-sm font-semibold text-gray-600">
              <a href="#">Brows Companies</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-5">
        <Button variant="link" className="text-[#4640DE] hover:no-underline">
          Login
        </Button>
        <Button className="bg-[#4640DE] hover:bg-[#4640DE] rounded-none">
          Sing Up
        </Button>
      </div>

      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
          >
            <Menu size={22} className="text-gray-600" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          className="w-60 flex flex-col gap-6 p-6 bg-white"
        >
          <div className="flex items-center gap-2">
            <Image src={logo} alt="logo" />
            <h3 className="text-xl font-bold text-gray-600">QuickHire</h3>
          </div>
          <hr className="border-gray-200" />
          <ul className="flex flex-col gap-5">
            <li className="text-sm font-semibold text-gray-600">
              <a href="#">Find Jobs</a>
            </li>
            <li className="text-sm font-semibold text-gray-600">
              <a href="#">Brows Companies</a>
            </li>
          </ul>
          <hr className="border-gray-200" />
          <div className="flex flex-col gap-3">
            <Button
              variant="link"
              className="text-[#4640DE] hover:no-underline justify-start px-0"
            >
              Login
            </Button>
            <Button className="bg-[#4640DE] hover:bg-[#4640DE] rounded-none w-full">
              Sing Up
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default Navbar;

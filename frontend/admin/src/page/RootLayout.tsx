import { SidebarNav } from "@/components/SidebarNav";
import React from "react";
import { Outlet } from "react-router";
import MobileSidebar from "../components/MobileSideBar";

const RootLayout = () => {
  return (
    <div className=" w-screen  relative overflow-x-hidden max-sm:flex-col flex h-screen">
      <div className="max-sm:hidden">
        <SidebarNav />
      </div>
      <div className="lg:hidden h-20 sticky p-8 border-b-2 border-border">
        <MobileSidebar />
      </div>
      <div className="w-full h-full ">
        <Outlet />
      </div>
    </div>
  );
};

export default RootLayout;

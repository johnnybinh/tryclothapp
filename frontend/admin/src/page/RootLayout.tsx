import { SidebarNav } from "@/components/SidebarNav";
import React from "react";
import { Outlet, Navigate } from "react-router";
import MobileSidebar from "../components/MobileSideBar";

const RootLayout = () => {
  const login = true;
  return (
    <div className=" w-screen  relative overflow-x-hidden max-sm:flex-col flex h-screen">
      <div className="max-sm:hidden">
        <SidebarNav />
      </div>
      <div className="lg:hidden h-20 sticky p-8 border-b-2 border-border">
        <MobileSidebar />
      </div>
      <div className="w-full h-full ">
        {login ? <Outlet /> : <Navigate to="/login" />}
      </div>
    </div>
  );
};

export default RootLayout;

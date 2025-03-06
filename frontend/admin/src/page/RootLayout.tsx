import { SidebarNav } from "@/components/SidebarNav";

import { Outlet, Navigate } from "react-router";
import MobileSidebar from "../components/MobileSideBar";

const RootLayout = () => {
  const login = true;
  return (
    <div className=" w-screen  relative overflow-x-hidden max-md:flex-col flex h-screen">
      <div className="max-md:hidden">
        <SidebarNav />
      </div>
      <div className="min-lg:hidden h-20 sticky top-0 bg-background p-4 border-b-2 border-border">
        <MobileSidebar />
      </div>
      <div className="w-full h-full ">
        {login ? <Outlet /> : <Navigate to="/login" />}
      </div>
    </div>
  );
};

export default RootLayout;

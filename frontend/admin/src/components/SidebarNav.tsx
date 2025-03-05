import { Home, LayoutList, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { GiClothes } from "react-icons/gi";

const navItems = [
  { icon: Home, label: "Home", color: "text-gray-600", url: "/home" },
  { icon: LayoutList, label: "Item", color: "text-gray-600", url: "/item" },
  { icon: User, label: "User", color: "text-gray-600", url: "/user" },
];

export function SidebarNav() {
  return (
    <div className=" w-64 p-4 border-r flex flex-col h-screen">
      <div className="flex items-center gap-2 mb-8">
        <GiClothes className="" size={24} />
        <span className="font-semibold">Trycloth Admin</span>
      </div>
      <nav className="space-y-2">
        {navItems.map((item, index) => (
          <Link key={index} to={item.url}>
            <Button
              variant="ghost"
              className={`w-full  justify-start ${item.color}`}
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.label}
            </Button>
          </Link>
        ))}
      </nav>
      <div className="mt-auto">
        <Button variant="ghost" className="w-full justify-start text-gray-600">
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}

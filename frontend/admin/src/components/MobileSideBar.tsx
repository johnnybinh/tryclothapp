import { Home, LayoutList, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { MdOutlineMenu } from "react-icons/md";
import { GiClothes } from "react-icons/gi";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { icon: Home, label: "Home", color: "text-gray-600", url: "/home" },
  { icon: LayoutList, label: "Item", color: "text-gray-600", url: "/item" },
  { icon: User, label: "User", color: "text-gray-600", url: "/user" },
];

export default function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger>
        <Button variant={"outline"}>
          <MdOutlineMenu />
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle className="flex gap-2 items-center">
            <GiClothes />
            <span className="font-semibold">Trycloth Admin</span>
          </SheetTitle>
          <SheetDescription>
            <div className="flex items-center gap-2 mb-8"></div>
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
              <Button
                variant="ghost"
                className="w-full justify-start text-gray-600"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
}

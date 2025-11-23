import {
  Home,
  Users,
  Building2,
  BedDouble,
  FileText,
  ScrollText,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "react-router-dom";

const menu = [
  { name: "Trang chủ", icon: Home, href: "/" },
  { name: "Quản lý tài khoản", icon: Users, href: "/account" },
  { name: "Toà nhà", icon: Building2, href: "/building" },
  { name: "Phòng", icon: BedDouble, href: "/rooms" },
  { name: "Hoá đơn", icon: FileText, href: "/invoice" },
  { name: "Hợp đồng", icon: ScrollText, href: "/contract" },
  { name: "Sự cố", icon: AlertTriangle, href: "/incident" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-[220px] h-screen border-r bg-white py-4 flex flex-col">
  

      {/* MENU */}
      <nav className="flex flex-col gap-1 px-2">
        {menu.map((item) => {
          const Icon = item.icon;
          const active = location.pathname === item.href;

          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition",
                active
                  ? "bg-black text-white"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

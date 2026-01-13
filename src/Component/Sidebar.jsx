import { useState } from "react";
import {
  Menu,
  X,
  ChevronDown,
  UserRound,
  LogOut,
  Star,
  ChartNoAxesColumnDecreasing,
  MessageCircleMore,
  Phone,
  CalendarCog,
  Mail,
  FileText,
  CalendarDays,
  Megaphone,
  Folder,
  LifeBuoy,
} from "lucide-react";

export default function Sidebar({
  user = {},
  role = "User",
  onLogout = () => {},
}) {
  const [isOpen, setIsOpen] = useState(false);     // mobile drawer
  const [collapsed, setCollapsed] = useState(false); // desktop collapse
  const [active, setActive] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const toggleSubmenu = key =>
    setOpenMenu(openMenu === key ? null : key);

  // -------- ROLE BASED MENU --------
  const menu = [
    { key: "overview", label: "Overview", icon: <Star size={20} />, role: "ALL" },

    {
      key: "leave",
      label: "Leave Section",
      icon: <CalendarCog size={20} />,
      role: "ALL",
      children: [
        { key: "applyLeave", label: "Apply Leave", icon: <CalendarDays size={18} /> },
        { key: "leaveHistory", label: "My Leave History", icon: <FileText size={18} /> },
      ]
    },

    {
      key: "communication",
      label: "Communication",
      icon: <MessageCircleMore size={20} />,
      role: "ALL",
      children: [
        { key: "announcements", label: "Announcements", icon: <Megaphone size={18} /> },
        { key: "messages", label: "Messages", icon: <Mail size={18} /> },
        { key: "contact", label: "Contact HR", icon: <Phone size={18} /> },
      ]
    },

    { key: "documents", label: "Documents", icon: <Folder size={20} />, role: "User" },

    {
      key: "adminPanel",
      label: "Admin Panel",
      icon: <ChartNoAxesColumnDecreasing size={20} />,
      role: "Admin",
      children: [
        { key: "stats", label: "Leave Analytics", icon: <ChartNoAxesColumnDecreasing size={18} /> },
        { key: "reviews", label: "Leave Approvals", icon: <FileText size={18} /> },
      ]
    },

    { key: "support", label: "Help & Support", icon: <LifeBuoy size={20} />, role: "ALL" },
  ];

  const visibleMenu = menu.filter(m => m.role === "ALL" || m.role === role);

  return (
    <>
      {/* ---------- MOBILE HEADER ---------- */}
      <div className="md:hidden flex items-center justify-between p-3 bg-[#01275A] border-b border-black/20">
        <h1 className="text-white font-semibold text-lg tracking-wide">
          Leave Application
        </h1>

        <button onClick={() => setIsOpen(true)} className="text-white">
          <Menu size={26} />
        </button>
      </div>

      {/* ---------- MOBILE BACKDROP ---------- */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
        />
      )}

      {/* ---------- SIDEBAR ---------- */}
      <aside
        className={`
          fixed md:static z-40
          h-screen
          ${collapsed ? "w-20" : "w-64"}
          flex flex-col text-white

          bg-gradient-to-b from-[#01275A] to-[#007649]
          border-r border-white
          backdrop-blur-lg shadow-[0_0_25px_rgba(0,0,0,.45)]

          transition-all duration-300 ease-in-out

          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >

        {/* ---------- PROFILE ---------- */}
        <div className="p-6 flex items-center justify-between border-b border-white">
          <div className="flex items-center gap-4">

            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-white/20 blur-xl opacity-40" />

              {user?.photo ? (
                <img
                  src={user.photo}
                  className="relative w-16 h-16 rounded-full object-cover border border-white/50 shadow-xl"
                />
              ) : (
                <div className="relative w-16 h-16 rounded-full flex items-center justify-center bg-white/15 border border-white/50 shadow-xl">
                  <UserRound size={30} />
                </div>
              )}
            </div>

            {!collapsed && (
              <div>
                <p className="font-semibold text-lg tracking-wide">
                  {user?.name || "Employee"}
                </p>
                <span className="text-xs text-white/80 tracking-wide">
                  {role === "Admin" ? "Administrator" : "User"}
                </span>
              </div>
            )}
          </div>

          {/* close icon mobile */}
          <button onClick={() => setIsOpen(false)} className="md:hidden text-white/80">
            <X size={20} />
          </button>
        </div>

        {/* ---------- COLLAPSE BUTTON (DESKTOP) ---------- */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden md:block ms-auto mt-2 mr-2 px-2 py-1 rounded-lg bg-white/20 border border-white/40 hover:bg-white/10 transition"
        >
          {collapsed ? "➤" : "◄"}
        </button>

        {/* ---------- MENU ---------- */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-3 no-scrollbar">

          {visibleMenu.map(item => (
            <div key={item.key}>

              {/* PARENT ITEM */}
              <button
                onClick={() =>
                  item.children ? toggleSubmenu(item.key) : setActive(item.key)
                }
                className={`
                  w-full flex items-center gap-4
                  px-4 py-3 rounded-2xl border
                  transition-all duration-300

                  ${active === item.key
                    ? "bg-white/25 border-white/60 shadow-[0_8px_25px_rgba(255,255,255,.25)]"
                    : "bg-white/5 border-white/30 hover:bg-white/10 hover:border-white/50"
                  }
                `}
              >
                {item.icon}

                {!collapsed && (
                  <span className="text-[15px] font-medium tracking-wide">
                    {item.label}
                  </span>
                )}

                {item.children && !collapsed && (
                  <ChevronDown
                    size={18}
                    className={`ml-auto transition ${openMenu === item.key ? "rotate-180" : ""}`}
                  />
                )}
              </button>

              {/* SUBMENU */}
              {item.children && openMenu === item.key && !collapsed && (
                <div className="ml-9 mt-2 space-y-2">
                  {item.children.map(child => (
                    <button
                      key={child.key}
                      onClick={() => setActive(child.key)}
                      className={`
                        w-full flex items-center gap-3
                        px-3 py-2 rounded-xl border
                        bg-white/5 hover:bg-white/10 transition

                        ${active === child.key
                          ? "border-white/70"
                          : "border-white/30"
                        }
                      `}
                    >
                      {child.icon}
                      <span className="text-sm">{child.label}</span>
                    </button>
                  ))}
                </div>
              )}

            </div>
          ))}

        </nav>

        {/* ---------- FOOTER ---------- */}
        <div className="p-4 border-t border-white">
          {!collapsed && (
            <p className="text-xs text-white/80 mb-2 tracking-wide">
              Logged in as: <span className="text-white">{role}</span>
            </p>
          )}

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl
            bg-white/20 border border-white/40 hover:bg-transparent transition"
          >
            <LogOut size={18} />
            {!collapsed && "Logout"}
          </button>
        </div>
      </aside>
    </>
  );
}
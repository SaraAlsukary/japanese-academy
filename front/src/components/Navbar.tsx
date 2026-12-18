import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

// Icons (lucide-react)
import {
  Home,
  Users,
  Layers,
  BookOpen,
  BadgeDollarSign,
  HelpCircle,
  MessageSquareText,
  Briefcase,
  Headphones,
  LayoutDashboard,
  LogOut,
  Menu,
  X,
} from "lucide-react";

// Hooks & Context
import { useLogout } from "../hooks/useAuthQueries";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const queryClient = useQueryClient();

  const { isAuthenticated, setIsAuthenticated } = useAuth();
  const logout = useLogout();

  // --- دالة موحدة لتسجيل الخروج ---
  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        localStorage.removeItem("token");

        // تحديث حالة التطبيق فوراً لتتغير الأزرار
        if (setIsAuthenticated) setIsAuthenticated(false);

        // تنظيف الكاش الخاص بـ React Query
        queryClient.clear();

        toast.success("تم تسجيل الخروج بنجاح");
        navigate("/home");
        setIsOpen(false);
      },
      onError: () => {
        toast.error("حدث خطأ أثناء تسجيل الخروج");
      },
    });
  };

  const topRowLinks = [
    { to: "/home", icon: Home, text: " الرئيسية" },
    { to: "Teachers", icon: Users, text: "المعلمون" },
    { to: "Levels", icon: Layers, text: "المستويات " },
    { to: "Subjects", icon: BookOpen, text: "المواد " },
    { to: "Fees", icon: BadgeDollarSign, text: "الرسوم " },
  ];

  const bottomRowLinks = [
    { to: "Questions", icon: HelpCircle, text: "الأسئلة الشائعة" },
    { to: "Comments", icon: MessageSquareText, text: "آراء الطلاب" },
    { to: "More_services", icon: Briefcase, text: "خدمات إضافية" },
    { to: "Support", icon: Headphones, text: "الدعم الفني" },
  ];

  const allNavLinks = [...topRowLinks, ...bottomRowLinks];

  const isLinkActive = (to: string) => {
    if (to === "/home") return pathname === "/home" || pathname === "/";
    return pathname.endsWith(`/${to}`) || pathname === to;
  };

  // --- مكون مخصص للأزرار الأساسية (حمراء / ذهبية حسب الهوية البصرية) ---
  const RedNavButton = ({
    children,
    onClick,
    compact = false,
    variant = "red",
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    compact?: boolean;
    variant?: "red" | "gold";
  }) => {
    const colorClasses =
      variant === "gold"
        ? "bg-brand-gold border-brand-gold hover:text-brand-gold"
        : "bg-brand-red border-brand-red hover:text-brand-red";

    return (
      <button
        type="button"
        onClick={onClick}
        className={`relative flex items-center justify-center font-bold text-white border-2 rounded-xl shadow-sm cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-95 whitespace-nowrap ${colorClasses} ${
          compact
            ? "w-[100px] md:w-full h-8 md:h-10 px-2.5 sm:px-3.5 text-sm sm:text-md min-w-0"
            : "px-4 py-1 w-33 xl:w-40 text-md xl:text-lg"
        }`}
      >
        {children}
      </button>
    );
  };

  // --- مكون مخصص لأزرار الإطار لتسجيل الخروج ---
  const OutlineNavButton = ({
    children,
    onClick,
    disabled,
    compact = false,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    compact?: boolean;
  }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`relative flex items-center justify-center font-bold text-brand-red border-2 border-brand-red bg-white rounded-md shadow-sm cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-red hover:text-white hover:shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${
        compact
          ? "w-full md:w-full h-10 px-2.5 sm:px-3.5 text-xs sm:text-sm min-w-0"
          : "px-4 py-2 w-33 xl:w-44 text-sm xl:text-lg"
      }`}
    >
      {children}
    </button>
  );

  const renderDesktopLink = (link: (typeof allNavLinks)[number]) => {
    const Icon = link.icon;
    const active = isLinkActive(link.to);
    return (
      <Link
        key={link.to}
        to={link.to}
        className={`inline-flex items-center gap-2 whitespace-nowrap px-3 py-2 rounded-md font-bold text-base xl:text-2xl leading-none transition-all duration-200 group ${
          active
            ? "bg-brand-red/10 text-brand-red"
            : "text-brand-black hover:bg-white/80 hover:text-brand-gold"
        }`}
      >
        <span className="inline-flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-110">
          <Icon
            size={20}
            className="shrink-0 text-brand-red xl:w-6 xl:h-6 transition-transform duration-300 group-hover:rotate-6"
          />
        </span>
        <span>{link.text}</span>
      </Link>
    );
  };

  return (
    <header dir="rtl" className="top-0 z-50 w-full bg-white shadow-sm border-b border-gray-200/80">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-24 lg:h-32 flex items-center justify-between gap-3">
        {/* 1. الشعار الدائري */}
        <Link to="/home" className="shrink-0 group">
          <div className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white shadow-md border-2 border-brand-red/30  flex items-center justify-center transition-transform duration-300 group-hover:scale-145 scale-140">
            <img
              src="/logo.png"
              alt="الشعار"
              className="w-full h-full object-contain rounded-full"
            />
          </div>
        </Link>

        {/* 2. أزرار التحكم - الموبايل */}
        <div className="flex items-center gap-1.5 sm:gap-2  max-w-[15rem] sm:max-w-[19rem] lg:hidden min-w-0 justify-center">
          {isAuthenticated ? (
            <>
              <Link to="user-panel" className="flex-1 min-w-0">
                <RedNavButton compact>لوحة التحكم</RedNavButton>
              </Link>
              <OutlineNavButton
                onClick={handleLogout}
                disabled={logout.isPending}
                compact
              >
                <LogOut size={18} className="ml-1 shrink-0" />
                <span>{logout.isPending ? "جاري..." : "خروج"}</span>
              </OutlineNavButton>
            </>
          ) : (
            <>
              <Link to="/home/Login_users" className="flex-1 min-w-0">
                <RedNavButton compact variant="gold">
                  تسجيل الدخول
                </RedNavButton>
              </Link>
              <Link to="/home/Register_account" className="flex-1 min-w-0">
                <RedNavButton compact>سجّل الآن</RedNavButton>
              </Link>
            </>
          )}
        </div>

        {/* 3. روابط الديسكتوب موزعة على صفين */}
        <nav className="hidden lg:flex flex-col items-center justify-center gap-2">
          <div className="flex items-center justify-center gap-2 xl:gap-4">
            {topRowLinks.map(renderDesktopLink)}
          </div>
          <div className="flex items-center justify-center gap-2 xl:gap-4">
            {bottomRowLinks.map(renderDesktopLink)}
          </div>
        </nav>

        {/* 4. أزرار التحكم - سطح المكتب */}
        <div className="hidden lg:flex flex-col gap-2 shrink-0">
          {isAuthenticated ? (
            <>
              <Link to="/home/user-panel">
                <RedNavButton>
                  <LayoutDashboard size={20} className="ml-1.5 shrink-0" />
                  <span>لوحة التحكم</span>
                </RedNavButton>
              </Link>
              <OutlineNavButton onClick={handleLogout} disabled={logout.isPending}>
                <LogOut size={20} className="ml-1.5 shrink-0" />
                <span>{logout.isPending ? "جاري الخروج..." : "تسجيل الخروج"}</span>
              </OutlineNavButton>
            </>
          ) : (
            <>
              <Link to="/home/Register_account">
                <RedNavButton>سجّل الآن</RedNavButton>
              </Link>
              <Link to="/home/Login_users">
                <RedNavButton variant="gold">تسجيل الدخول</RedNavButton>
              </Link>
            </>
          )}
        </div>

        {/* 5. زر قائمة الموبايل */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden relative w-11 h-11 flex items-center justify-center rounded-xl text-brand-red hover:bg-gray-100/80 transition-colors shrink-0 cursor-pointer active:scale-95"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <Menu
            size={28}
            className={`absolute transition-all duration-300 ${
              isOpen ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
            }`}
          />
          <X
            size={28}
            className={`absolute transition-all duration-300 ${
              isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
            }`}
          />
        </button>
      </div>

      {/* قائمة الموبايل المنسدلة */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[48rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 border-t-2 border-b-2 border-gray-200 px-4 py-1 divide-y divide-gray-200">
          {allNavLinks.map((link, index) => {
            const Icon = link.icon;
            const active = isLinkActive(link.to);
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: isOpen ? `${index * 35}ms` : "0ms" }}
                className={`group flex items-center gap-3.5 py-3.5 px-2 font-bold text-lg transition-all duration-300 ${
                  active ? "text-brand-red" : "text-brand-black hover:text-brand-gold"
                } ${isOpen ? "translate-x-0 opacity-100" : "translate-x-2 opacity-0"}`}
              >
                <Icon
                  size={22}
                  className="shrink-0 text-brand-red transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                />
                <span>{link.text}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}

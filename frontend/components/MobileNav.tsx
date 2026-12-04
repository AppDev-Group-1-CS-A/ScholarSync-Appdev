"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, BookOpen, PlusCircle, LogOut, ShieldAlert, User, Settings } from "lucide-react";
import { SignOutButton } from "@clerk/nextjs";

interface MobileNavProps {
  status: "authenticated" | "unauthenticated" | "loading";
  isAdmin?: boolean;
  session?: {
    userId: string;
    firstName: string;
    email: string;
    role: string;
  } | null;
}

export default function MobileNav({ status, isAdmin, session }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsOpen(false);

  // Lock background scroll when drawer is open & handle Escape key
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          closeMenu();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  return (
    <div className="md:hidden">
      {/* Hamburger Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="min-h-11 min-w-11 flex items-center justify-center p-2.5 rounded-xl text-[#212a3b] hover:bg-black/5 transition-colors"
        aria-label="Open mobile menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
      >
        <Menu size={24} />
      </button>

      {/* Drawer Overlay Backdrop */}
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 transition-opacity"
          onClick={closeMenu}
          aria-label="Close mobile menu"
        />
      )}

      {/* Slide-out Drawer Panel */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-navigation-title"
        className={`fixed top-0 right-0 h-full w-[min(85vw,300px)] bg-[#f8f4e9] z-50 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-6 border-b border-black/10">
            <Link href="/" onClick={closeMenu} className="flex items-center gap-1">
              <Image src="/assets/logo.png" alt="" width={32} height={20} />
              <span id="mobile-navigation-title" className="font-serif font-bold text-xl text-[#212a3b]">ScholarSync</span>
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              className="min-h-11 min-w-11 flex items-center justify-center p-2 rounded-lg hover:bg-black/5 text-[#212a3b]"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-3 mt-6">
            <Link
              href="/"
              onClick={closeMenu}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                pathname === "/" ? "bg-[var(--color-brand)] text-white" : "text-[#212a3b] hover:bg-black/5"
              }`}
            >
              <BookOpen size={18} />
              <span>My Library</span>
            </Link>

            {status === "authenticated" && !isAdmin && (
              <Link
                href="/books/new"
                onClick={closeMenu}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  pathname.startsWith("/books/new") ? "bg-[var(--color-brand)] text-white" : "text-[#212a3b] hover:bg-black/5"
                }`}
              >
                <PlusCircle size={18} />
                <span>Upload New Book</span>
              </Link>
            )}

            {status === "authenticated" && (
              <Link
                href="/settings"
                onClick={closeMenu}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  pathname.startsWith("/settings") ? "bg-[var(--color-brand)] text-white" : "text-[#212a3b] hover:bg-black/5"
                }`}
              >
                <Settings size={18} />
                <span>Settings</span>
              </Link>
            )}

            {isAdmin && (
              <Link
                href="/admin"
                onClick={closeMenu}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                  pathname.startsWith("/admin") ? "bg-[var(--color-brand)] text-white" : "text-[#212a3b] hover:bg-black/5"
                }`}
              >
                <ShieldAlert size={18} />
                <span>Control Center</span>
              </Link>
            )}
          </nav>
        </div>

        {/* Footer Auth Controls */}
        <div className="pt-6 border-t border-black/10">
          {status === "unauthenticated" ? (
            <div className="flex flex-col gap-2">
              <Link
                href="/sign-in"
                onClick={closeMenu}
                className="w-full min-h-11 flex items-center justify-center py-2.5 rounded-xl border border-[#212a3b] font-bold text-sm text-[#212a3b]"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                onClick={closeMenu}
                className="w-full min-h-11 flex items-center justify-center py-2.5 rounded-xl bg-[#212a3b] font-bold text-sm text-white"
              >
                Sign Up
              </Link>
            </div>
          ) : status === "authenticated" ? (
            <div className="flex flex-col gap-3">
              {/* User Profile Card */}
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-black/5">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                    isAdmin
                      ? "bg-[#212a3b] text-white"
                      : "bg-[#f3e4c7] text-[#663820]"
                  }`}
                >
                  <User size={18} />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-semibold text-sm text-[#212a3b] truncate">
                    {session?.firstName || "Scholar"} {isAdmin && "(Admin)"}
                  </span>
                  {session?.email && (
                    <span className="text-xs text-gray-500 truncate">
                      {session.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Sign Out Button */}
              {session?.userId === "admin_standalone" ? (
                <button
                  type="button"
                  onClick={async () => {
                    closeMenu();
                    const { logoutAdmin } = await import("@/lib/actions/admin.actions");
                    await logoutAdmin();
                    window.location.href = "/admin-login";
                  }}
                  className="w-full min-h-11 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 text-red-600 font-bold text-sm hover:bg-red-100 transition-colors"
                >
                  <LogOut size={16} />
                  <span>Admin Sign Out</span>
                </button>
              ) : (
                <SignOutButton redirectUrl="/sign-in">
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="w-full min-h-11 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-50 text-red-600 font-bold text-sm hover:bg-red-100 transition-colors"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </SignOutButton>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
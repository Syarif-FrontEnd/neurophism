"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Logo from "@/public/assets/logo.png";

import { motion, AnimatePresence } from "framer-motion";
import { Globe, Menu, X } from "lucide-react";
import { Button } from "../ui/Button";

const navItems = [
  { name: "Sign In", href: "#sign" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "#blog" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto py-4 px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src={Logo}
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
            />
          </Link>

          <button
            className="block lg:hidden text-gray-800"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-4 bg-white/30 border border-white/40 backdrop-blur-md py-3 px-6 rounded-full">
              <div className="flex items-center gap-6 px-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm md:text-base font-normal hover:text-primary transition"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <Button variant="secondary">Sign Up</Button>
            </div>

            <div className="hidden lg:flex items-center gap-2 bg-white/30 border border-white/40 backdrop-blur-md py-3 px-6 rounded-full">
              <p className="text-sm md:text-base font-normal">EN</p>
              <Globe className="text-primary" />
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              key="sidebar"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="fixed top-0 left-0 h-full w-64 bg-white/80 backdrop-blur-xl border-l border-white/30 z-50 flex flex-col justify-between"
            >
              <div className="p-6 flex justify-between items-center border-b border-white/40">
                <Image
                  src={Logo}
                  alt="Logo"
                  width={36}
                  height={36}
                  className="object-contain"
                />
                <button onClick={() => setMobileOpen(false)}>
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>

              <div className="flex flex-col gap-6 p-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg text-text-primary font-medium hover:text-primary transition"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Button variant="secondary" className="mt-4">
                  Sign Up
                </Button>
              </div>

              <div className="border-t border-white/40 p-6 flex items-center gap-3">
                <Globe className="text-primary" />
                <p className="text-text-primary font-medium">EN</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

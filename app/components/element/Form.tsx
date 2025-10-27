"use client";

import { motion } from "framer-motion";
import { Mail, Lock, MoveUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/Button";

export default function Form() {
  return (
    <>
      <div className="flex flex-col md:flex-row items-center gap-3 w-full">
        <motion.div
          className="relative flex-1 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/30 border-2 border-white/40 backdrop-blur-md text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300"
          />
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-6 h-6 pointer-events-none" />
        </motion.div>

        <motion.div
          className="relative flex-1 w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <input
            type="password"
            placeholder="password"
            className="w-full pl-12 pr-4 py-3 rounded-lg bg-white/30 border-2 border-white/40 backdrop-blur-md text-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300"
          />
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600 w-6 h-6 pointer-events-none" />
        </motion.div>

        <Button variant="primary">Sign In</Button>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-700 font-semibold">
        <motion.label
          className="flex items-center gap-2 cursor-pointer select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <input
            type="checkbox"
            name="remember"
            className="w-4 h-4 rounded-md border border-gray-700 bg-transparent checked:bg-orange-500 checked:border-orange-500 transition-all duration-300 cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          Remember me
        </motion.label>

        <motion.div
          className="flex items-center justify-center gap-2 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p className="m-0">Don’t have an account?</p>

          <Link
            href="#"
            className="flex items-center gap-1 text-blue-400 hover:underline font-semibold transition-colors duration-300 group"
          >
            Sign Up Now
            <MoveUpRight
              size={14}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </motion.div>
      </div>
    </>
  );
}

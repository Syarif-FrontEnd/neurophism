"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Sosmed from "../element/Sosmed";
import Form from "../element/Form";

export default function Hero() {
  return (
    <main className="relative w-full flex flex-col items-center bg-linear-to-b from-[#EAF3FF] to-[#C9E3FF] font-poppins text-center px-6 py-24 pb-20 md:pb-28">
      <div className="absolute top-30 left-150 w-[300px] h-[300px] bg-linear-to-b from-[#8bb8f3] to-[#0f6bcd] blur-[90px] rounded-full z-0"></div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="z-10 mt-10 px-4"
      >
        <span className="text-sm font-normal bg-white/30 border border-white/40 backdrop-blur-md py-1.5 px-3 rounded-full">
          No#1 SMM Panel in the World 🎉
        </span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        data-text="Discover #1"
        aria-label="Discover #1"
        className="z-10 text-4xl md:text-5xl lg:text-6xl font-bold mt-6 text-transparent bg-linear-to-tl from-purple-800 via-purple-600 to-purple-400 bg-clip-text"
        style={{
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          WebkitTextStroke: "0.5px white",
          textShadow:
            "0 1px 1px rgba(0,0,0,0.6), inset 0 -1px 0 rgba(0,0,0,0.3)",
        }}
      >
        Discover #1
      </motion.h1>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-transparent bg-linear-to-tl from-orange-600 via-orange-400 to-orange-200 bg-clip-text"
        style={{
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          WebkitTextStroke: "0.5px white",
          textShadow:
            "0 1px 1px rgba(0,0,0,0.6), inset 0 -1px 0 rgba(0,0,0,0.3)",
        }}
      >
        Best SMM Panel Service & Affordable
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="z-10 max-w-4xl mx-auto text-sm md:text-base font-normal mt-6"
      >
        SMM Panel World provides the fastest, easist, and most affordable social
        media marketing services globally. Boost your visibility, engage your
        target audience, and grow your brand on any platform. We offer 24/7
        support and are ideal for both direct customers and resellers.
      </motion.p>

      <motion.div
        className="flex items-center justify-center mt-6 gap-3 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <div className="flex -space-x-4">
          <Image
            src="/assets/1.jpg"
            alt="user1"
            width={40}
            height={40}
            className="rounded-full border-2 border-white/40 backdrop-blur-md"
          />
          <Image
            src="/assets/2.jpg"
            alt="user2"
            width={40}
            height={40}
            className="rounded-full border-2 border-white/40 backdrop-blur-md"
          />
          <Image
            src="/assets/3.jpg"
            alt="user3"
            width={40}
            height={40}
            className="rounded-full border-2 border-white/40 backdrop-blur-md"
          />
          <Image
            src="/assets/4.jpg"
            alt="user4"
            width={40}
            height={40}
            className="rounded-full border-2 border-white/40 backdrop-blur-md"
          />
          <div className="p-4 bg-white/30 border border-white/40 backdrop-blur-md rounded-full font-medium">
            1K+
          </div>
        </div>
        <p className="text-gray-800 text-base font-medium">
          <span className="font-semibold">140,675</span> Total Users
        </p>
      </motion.div>

      <div className="w-full max-w-4xl space-y-4 mt-10 z-10">
        <Form />
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 z-10">
        <Sosmed />
      </div>
    </main>
  );
}

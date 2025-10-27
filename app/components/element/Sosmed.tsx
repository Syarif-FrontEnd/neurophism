"use client";

import { motion } from "framer-motion";

import Instagram from "@/public/assets/social.png";
import Facebook from "@/public/assets/facebook.png";
import Youtube from "@/public/assets/youtube.png";
import Tiktok from "@/public/assets/tiktok1.png";
import Image from "next/image";

export default function Sosmed() {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-center md:justify-between gap-6 md:gap-20 text-center md:text-left ">
      <motion.div
        className="flex flex-col items-center md:items-start justify-center gap-y-1 mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-sm text-gray-700 font-semibold">Providing 1000+</p>
        <p className="text-sm text-gray-700 font-semibold">
          Social media marketing service
        </p>
      </motion.div>

      <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 md:gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(255, 100, 50, 0.35), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Instagram} width={25} height={25} alt="Instagram" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(24, 119, 242, 0.4), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Facebook} width={25} height={25} alt="Facebook" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(255, 0, 0, 0.4), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Youtube} width={25} height={25} alt="YouTube" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(238, 29, 82, 0.3), inset 0 10px 15px -10px rgba(105, 201, 208, 0.3), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Tiktok} width={25} height={25} alt="TikTok" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(255, 100, 50, 0.35), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Instagram} width={25} height={25} alt="Instagram" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(24, 119, 242, 0.4), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Facebook} width={25} height={25} alt="Facebook" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(255, 0, 0, 0.4), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Youtube} width={25} height={25} alt="YouTube" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(238, 29, 82, 0.3), inset 0 10px 15px -10px rgba(105, 201, 208, 0.3), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Tiktok} width={25} height={25} alt="TikTok" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(255, 100, 50, 0.35), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Instagram} width={25} height={25} alt="Instagram" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="p-3 bg-white/20 border border-white/40 rounded-xl backdrop-blur-md relative overflow-hidden"
          style={{
            boxShadow: `inset 0 20px 25px -10px rgba(24, 119, 242, 0.4), inset 0 5px 10px -5px rgba(0, 0, 0, 0.2)`,
          }}
        >
          <Image src={Facebook} width={25} height={25} alt="Facebook" />
        </motion.div>
      </div>
    </div>
  );
}

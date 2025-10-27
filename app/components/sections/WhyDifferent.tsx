"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Banknote, Globe, Link } from "lucide-react";
import { Button } from "../ui/Button";

export default function Why() {
  return (
    <div className="relative w-full flex flex-col items-center bg-linear-to-b from-[#C9E3FF] to-[#EAF3FF] font-poppins px-6 py-24 pb-20 md:pb-28">
      <motion.span
        className="absolute top-0 py-2 px-4 rounded-full bg-white shadow-sm text-2xl font-semibold text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Why are we different?
      </motion.span>
      <motion.p
        className="max-w-3xl mx-auto text-sm md:text-base font-normal text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        We stand behind every service we offer. Our goal isnt just to increase
        your numbers, but to provide high-quality solutions that drive real
        interactions from genuine accounts, not bots. Thats why we are proud to
        be one of the most effective and affordable SMM panels available.
      </motion.p>

      <div className="relative max-w-7xl mx-auto px-6 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative bg-linear-to-bl from-purple-500/50 via-purple-300/50 to-purple-500/50 border border-white/30 backdrop-blur-xl rounded-2xl p-6 overflow-hidden min-h-[280px] md:min-h-[360px]"
          >
            <motion.h3
              className="text-xl font-semibold text-gray-800"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Api Supported / Child Panel
            </motion.h3>
            <motion.p
              className="text-gray-600 mt-2"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              We provide API access and reseller panels for members who want to
              launch their own website.
            </motion.p>

            <div className="relative w-full h-full">
              <div className="absolute top-10 -right-60">
                <Image
                  src="/assets/img-card.png"
                  alt="API Panel"
                  width={600}
                  height={600}
                  className="object-contain max-w-full h-auto"
                />
              </div>

              <div className="absolute top-5 md:top-10 right-10 bg-white/30 border-2 border-white/40 backdrop-blur-md rounded-full p-4 shadow-md">
                <Globe className="w-8 h-8" />
              </div>
              <div className="absolute top-40 left-0 bg-white/30 border-2 border-white/40 backdrop-blur-md rounded-full p-4 shadow-md">
                <Link className="w-8 h-8" />
              </div>
            </div>
          </motion.div>

          <div className="grid grid-rows-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative bg-linear-to-b from-green-200/50 to-emerald-100/50 border border-white/30 backdrop-blur-xl rounded-2xl p-6 overflow-hidden min-h-[280px] md:min-h-[170px]"
            >
              <div className="relative z-10 max-w-64 mt-10">
                <h3 className="text-xl font-semibold text-gray-800">
                  Affordable Rates
                </h3>
                <p className="text-gray-600 mt-2">
                  Get reliable service at a price that fits your budget.
                </p>
              </div>

              <div className="absolute -right-50 -bottom-20 md:-right-10 w-[400px] h-[200px] md:w-[250px] md:h-[200px] overflow-hidden">
                <Image
                  src="/assets/money.png"
                  alt="Affordable Rates"
                  fill
                  className="object-contain opacity-90"
                />
              </div>

              <div className="absolute top-50 left-20 md:top-20 md:left-70 bg-white/30 border-2 border-white/40 backdrop-blur-md rounded-full p-4 shadow-md">
                <Banknote className="w-8 h-8" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative bg-linear-to-b from-blue-200/50 to-cyan-100/50 border border-white/30 backdrop-blur-xl rounded-2xl p-6 shadow-lg flex flex-col justify-between min-h-[280px] md:min-h-[170px]"
            >
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  Everything You Need in an Affordable SMM Panel
                </h3>
                <p className="text-gray-600 mt-2">
                  Globally trusted SMM services with 24/7 expert support. Boost
                  your presence across major platforms with cost-effective
                  packages for likes, comments, and followers.
                </p>
              </div>

              <div className="mt-4">
                <Button variant="primary">Grow Your Social Media →</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

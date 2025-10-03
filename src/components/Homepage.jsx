// src/components/Navbar.jsx
import React from "react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import Solutions from "./Solutions";
import Navbar from "./Navbar";
import { useRef } from "react";

export default function Homepage() {
  const solutionsRef = useRef(null);
const divVariants = {
  offscreen: { y: 200, opacity: 0 },
  onscreen: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { type: "spring", bounce: 0.2, duration: 3.0 }
  }
};

  function Label({ children }) {
  return (
    <p className="uppercase text-white/70 text-[11px] leading-[12px] tracking-[0.28em]">
      {children}
    </p>
  );
}

function SmallLabel({ children }) {
  return (
    <p className="uppercase text-white/50 text-[11px] leading-[12px] tracking-[0.24em]">
      {children}
    </p>
  );
}

function Address({ children }) {
  return <p className="mt-[6px] text-[17px] leading-[26px] text-white/90">{children}</p>;
}

function ItemLink({ children }) {
  return (
    <li>
      <a href="#" className="text-[16px] leading-[26px] text-white hover:text-white/90">
        {children}
      </a>
    </li>
  );
}
  function ListRow({ text, last = false }) {
  return (
    <a
      href="#"
      className={`flex items-center justify-center lg:justify-start w-full select-none
                  lg:px-[24px] lg:pl-[30px]  h-[64px]
                  text-gray-800 uppercase tracking-[0.02em]
                 md:text-[30px] text-[26px] leading-[28px] font-[400]
                   border-b border-black/10`}
    >
      {text}
    </a>
  );
}
 const scrollToSolutions = () => {
    solutionsRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="overflow-hidden" >



  
      <Navbar scrollToSolutions={scrollToSolutions} 
      />
     <div className="
      relative bg-black w-full overflow-hidden
      h-[630px] sm:h-[500px] md:h-[900px] lg:h-[1350px] xl:h-[1530px]   /* desktop height unchanged */
    ">
      {/* BACKGROUND IMAGE (stays full bleed) */}
      <img
        src="./images/bgg.png"
        alt="Gradient"
        className="absolute inset-0  w-full h-full object-cover z-0"
      />

      {/* FOREGROUND IMAGE (desktop unchanged; scaled/positioned on small screens) */}
      <img
        src="./images/bg2.png"
        alt="Main background"
        className="
          relative w-full h-full z-10
           left-3 md:left-10 top-10 sm:top-24 lg:top-36 
          scale-110 sm:scale-110 lg:scale-110 2xl:scale-115
          transform rotate-y-20
          object-cover
        "
      />

      {/* BIG BACKGROUND WORDS (desktop unchanged; reposition on small) */}
      <div
        className="
          pointer-events-none absolute z-20
          left-4 right-18 mx-auto px-4 md:px-8
          top-16 sm:top-28 lg:top-42
          max-w-[92%] sm:max-w-[680px] md:max-w-[820px] lg:max-w-7xl
        "
      >
        <div className="select-none text-left tracking-normal mix-blend-screen drop-shadow uppercase">
          <div className="
            text-white/5 font-extrabold leading-[1.1]
            text-[36px] sm:text-[48px] md:text-[70px] lg:text-[89px]
          ">
            Zero-Loss
          </div>
          <div className="
            text-white/5 font-thin leading-[1.1]
            text-[36px] sm:text-[48px]  md:text-[70px] lg:text-[89px]
          ">
            Business
          </div>
          <div className="
            text-white/5 font-extrabold leading-[1.1] mb-6 sm:mb-8 md:mb-10
            text-[36px] sm:text-[48px]  md:text-[70px] lg:text-[89px]
          ">
            Continuity
          </div>
        </div>
      </div>

      {/* BOTTOM FADE + CENTER TEXT (desktop unchanged; scaled down for small) */}
      <div
        className="
          absolute bottom-0 z-10 w-full
          h-[360px] sm:h-[520px] lg:h-[750px]
          bg-gradient-to-b from-black/0 via-black/70 to-black/100
        "
      >
        <motion.div
  className=" p-10 rounded-lg"
  initial="offscreen"
  whileInView="onscreen"
  viewport={{ once: true , amount: 0.2 }}
  variants={divVariants}
>
        <section className="
          relative w-full bg-transparent
          mt-10 sm:mt-16 lg:mt-50   /* keep desktop offset */
        ">
          <div className="mx-auto max-w-[980px] px-4 sm:px-6 md:px-8">
            {/* OVERLINE */}
            <div className="pt-[0px] sm:pt-[22px] lg:pt-[26px] flex items-center justify-center gap-2">
              <span className="text-white/70 text-[10px] leading-none">↘︎</span>
              <span className="uppercase text-white/70 tracking-[0.32em] text-[10px] leading-[12px]">
                What we do
              </span>
            </div>

            {/* LINE 1 */}
            <h1 className="
              mt-[14px] sm:mt-[18px] lg:mt-[12px]
              text-center font-light text-white
              text-[20px] leading-[34px]
              sm:text-[36px] sm:leading-[48px]
              md:text-[39px] md:leading-[56px]
            ">
              Turning complex network technology
            </h1>

            {/* LINE 2 */}
            <h2 className="
              mt-[10px] sm:mt-[12px] lg:mt-[14px]
              text-center font-bold text-white
              text-[22px] leading-[30px]
              sm:text-[28px] sm:leading-[38px]
              md:text-[40px] md:leading-[46px]
              
            ">
              into <span className="font-extrabold">business solutions that save you</span>
              <br className="hidden md:block" />
              <span className="md:hidden"> </span>
              time money and stress
            </h2>
          </div>
        </section>
        </motion.div>
      </div>
    </div>
    




  <Solutions ref={solutionsRef} />






      <motion.div
  className="  rounded-lg"
  initial="offscreen"
  whileInView="onscreen"
  viewport={{ once: true , amount: 0.2 }}
  variants={divVariants}
>
    <section className="w-full bg-black px-7 md:px-1 text-white py-[100px] md:py-[280px] flex flex-col items-center justify-center text-center ">
      {/* Overline */}
      <div className="flex items-center justify-center gap-[6px] mb-[18px]">
          <span className="text-[12px] leading-none text-white/70">↘︎</span>
          <span className="uppercase tracking-[0.32em] text-[11px] leading-[12px] text-white/70">
            Our Network
          </span>
      </div>

      {/* Heading */}
      <h2 className="sm:text-[28px] text-[20px] md:text-[38px] leading-[35px] md:leading-[48px] font-[400] max-w-[800px]">
        Designed with the latest technology for{" "}
        <span className="font-[700]">
          performance, flexibility and high capacity.
        </span>
      </h2>

      {/* Buttons */}
      <div className="mt-[40px] flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* Gradient button */}
        <button
          type="button"
          className="rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FF94]
                     text-white text-[11px] font-[700] tracking-[0.08em]
                     px-[56px] py-[26px] uppercase hover:opacity-90 transition hover:cursor-pointer  hover:bg-gradient-to-b hover:from-white/0 hover:via-white/70 hover:to-white/100"
        >
          Find out more
        </button>

        {/* Outline button */}
   <button
  type="button"
  className="
    rounded-full border border-white/20 text-white
    text-[11px] font-[700] tracking-[0.08em] px-[51px] py-[26px]
    uppercase transition-all duration-700
    bg-transparent bg-gradient-to-r from-transparent to-transparent
    hover:from-[#00E5FF] hover:to-[#00FF94] hover:cursor-pointer
  "
>
  Our Looking Glass
</button>

      </div>
    </section></motion.div>
       <section className="w-full bg-white text-black py-[48px] sm:py-[60px] md:py-[72px] lg:py-[120px]">
  <div className="mx-auto max-w-[1220px] px-[20px] sm:px-[20px] md:px-[46px]  lg:px-[32px] xl:px-[2px]">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] sm:gap-[32px] lg:gap-[40px] items-start">
      {/* LEFT: Image */}
      <div className="lg:col-span-7 flex justify-center ">
        <div className="w-full max-w-[700px] scale-105">
          <img
            src="./images/disc.png"
            alt="Team discussion"
            className="w-full hover:scale-105 hover:shadow-gray-600 transition-transform duration-200 shadow-2xl h-auto sm:w-[480px] sm:h-[480px] md:w-[700px] md:h-[520px] lg:w-[600px] lg:h-[600px] object-cover"
          />
        </div>
      </div>

      {/* RIGHT: Text + CTA */}
      <div className="lg:col-span-5  mt-10 sm:mt-14 md:mt-16 lg:mt-28  text-center lg:text-left">
        {/* Overline */}
        <div className="flex items-center justify-center lg:justify-start gap-[6px] mb-[12px] sm:mb-[14px]">
          <span className="text-[9px] sm:text-[10px] leading-none text-black/60">↘︎</span>
          <span className="uppercase tracking-[0.32em] text-[9px] sm:text-[10px] leading-[12px] font-bold  text-black/100">
            About us
          </span>
        </div>

        {/* Heading */}
        <h3 className="text-[22px] leading-[30px] sm:text-[28px] sm:leading-[38px] md:text-[32px] md:leading-[42px] lg:text-[36px] lg:leading-[46px] font-[300] text-black/100 max-w-[520px] mx-auto lg:mx-0">
          Navigating the technology
          <br className="hidden sm:block" />
          and communication
          <br className="hidden sm:block" />
          provider marketplace
          <br className="hidden sm:block" />
          shouldn’t be a complex
          <br className="hidden sm:block" />
          and daunting process.
        </h3>

        {/* CTA */}
        <button
          type="button"
          className="mt-[22px] sm:mt-[26px] lg:mt-[45px] inline-flex items-center justify-center
                     rounded-full bg-black text-white cursor-pointer
                     py-[16px] sm:py-[18px] md:py-[20px] lg:py-[22px]
                     px-[32px] sm:px-[40px] md:px-[46px] lg:px-[50px]
                     text-[10px] sm:text-[11px] font-[700] tracking-[0.12em] uppercase
                     shadow-[0_0_0_1px_rgba(255,255,255,0.08)] hover:from-[#00E5FF] hover:bg-gradient-to-r hover:to-[#00FF94]"
        >
          About Optinet
        </button>
      </div>
    </div>
  </div>
</section>

  <section className="w-full bg-white">
  <div className="mx-auto max-w-[1420px] px-[16px] sm:px-[20px] md:px-[28px] pb-[60px] sm:pb-[80px] md:pb-[100px]">
    {/* Label with hairlines */}
    <div className="flex items-center justify-center gap-[12px] py-[50px] sm:py-[70px] md:py-[90px]">
      <div className="h-px w-full border-t border-black/10" />
      <span className="uppercase text-nowrap font-bold tracking-[0.24em] text-[10px] sm:text-[11px] leading-[12px] text-black/70">
        Trusted by
      </span>
      <div className="h-px w-full border-t border-black/10" />
    </div>

    {/* Logos row */}
    <div
      className="
        mt-[20px] sm:mt-[24px]
        flex flex-wrap items-center justify-center lg:justify-between
        gap-x-[30px] sm:gap-x-[40px] md:gap-x-[50px]
        gap-y-[20px] sm:gap-y-[30px]
      "
    >
      <img
        src="./images/corus.png"
        alt="Corus Hotels"
        className="h-[36px] sm:h-[40px] md:h-[42px] object-contain opacity-13 hidden lg:block"
      />
      <img
        src="./images/siemens.png"
        alt="Siemens"
        className="h-[22px] sm:h-[24px] md:h-[26px] object-contain"
      />
      <img
        src="./images/samsung.png"
        alt="Samsung"
        className="h-[22px] sm:h-[24px] md:h-[26px] object-contain"
      />
      <img
        src="./images/bellway.png"
        alt="Bellway"
        className="h-[32px] sm:h-[36px] md:h-[38px] object-contain"
      />
      <img
        src="./images/otis.png"
        alt="OTIS"
        className="h-[24px] sm:h-[25px] md:h-[27px] object-contain"
      />
      <img
        src="./images/ncp.png"
        alt="NCP"
        className="h-[26px] sm:h-[28px] md:h-[30px] object-contain"
      />
      <img
        src="./images/corus.png"
        alt="Corus Hotels"
        className="h-[36px] sm:h-[40px] md:h-[42px] object-contain opacity-13 hidden lg:block"
      />
    </div>
  </div>
</section>

     <section className="relative w-full h-[100vh] min-h-[560px] bg-black overflow-hidden">
      {/* Background image */}
      <img
        src="./images/women.png" /* <-- replace with your image */
        alt="Hood Group contact centre"
        className="absolute inset-0 w-full h-full object-cover"
      />

   
     

      {/* Centered copy */}
      <div className="relative z-10 h-full w-full flex items-center justify-center">
        <div className="text-center px-6">
          {/* Overline */}
          <div className="flex items-center justify-center gap-[6px] mb-[14px]">
            <span className="text-[10px] leading-none text-white/85">↘︎</span>
            <span className="uppercase tracking-[0.32em] text-[10px] leading-[12px] text-white/85">
              Hood Group Case Study
            </span>
          </div>

          {/* Title */}
          <h1 className="text-white font-[300] tracking-[0.02em]
                         text-[44px] leading-[48px]
                         md:text-[72px] md:leading-[78px]
                         lg:text-[96px] lg:leading-[100px]">
            HOOD GROUP
          </h1>

          {/* Subcopy */}
          <p className="mx-auto mt-[14px] max-w-[360px] text-white/90 font-400
                        text-[16px] leading-[20px] md:text-[14px] md:leading-[22px]">
            Optinet ensures contact centre agents maintain
            uninterrupted conversation during <span className="underline decoration-white/60 underline-offset-[3px]">network outages</span>
          </p>

          {/* CTA */}
          <button
            type="button"
            className="mt-[22px] inline-flex items-center justify-center
                       rounded-full bg-white/90 text-black
                       h-[46px] px-[28px] hover:cursor-pointer
                       text-[11px] font-[700] tracking-[0.12em] uppercase
                       hover:bg-white transition  hover:from-[#00E5FF] hover:bg-gradient-to-r hover:to-[#00FF94]"
          >
            Read More
          </button>
        </div>
      </div>
    </section>
<section className="w-full bg-black py-[60px] pb-0 sm:pb-0 sm:py-[80px] md:py-[0] md:pt-[80px]  lg:py-[120px] xl:py-[150px]">
  <div className="mx-auto max-w-[1520px] px-[16px] xl:ml-20 lg:ml-8 sm:px-[20px] md:px-[40px] lg:px-[0px] xl:px-[40px]">
    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-[40px] sm:gap-[60px] md:gap-[80px] lg:gap-[60px] xl:gap-[120px]">
      
      {/* LEFT IMAGE */}
      <div className="lg:col-span-6 flex justify-center">
        <img
          src="./images/men.png" 
          alt="Network technician"
          className="w-[400px]  hover:scale-105 hover:shadow-gray-600 transition-transform duration-200 shadow-2xl md:w-[700px] lg:w-[700px] xl:w-[600px] 
                     h-[370px] md:h-[610px] lg:h-[510px] xl:h-[610px] object-cover"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="lg:col-span-6 text-center lg:text-left mt-10 md:mt-0 lg:mt-0">
        {/* Overline */}
        <div className="flex items-center justify-center lg:justify-start gap-[6px] mb-[12px] sm:mb-[14px]">
          <span className="text-[9px] sm:text-[10px] leading-none text-white/80">↘︎</span>
          <span className="uppercase tracking-[0.32em] font-bold text-[10px] sm:text-[11px] leading-[12px] text-white/80">
            Why Optinet
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-[22px] sm:text-[26px] md:text-[32px] lg:text-[39px] 
                       leading-[32px] sm:leading-[38px] md:leading-[44px] lg:leading-[48px] 
                       font-light text-white max-w-[460px] mx-auto lg:mx-0">
          Put your network <br />
          <span className="font-[700]">in safe hands</span>
        </h2>

        {/* Subtext */}
        <p className="mt-[14px] sm:mt-[16px] text-[14px] sm:text-[15px] 
                     leading-[20px] sm:leading-[22px] font-extralight 
                     text-white/60 max-w-[420px] mx-auto lg:mx-0">
          Our loyal customers trust us to manage some of their
          most business-critical systems.
        </p>

        {/* CTA Button */}
        <button
          type="button"
          className="mt-[22px] sm:mt-[26px] lg:mt-[28px] hover:cursor-pointer inline-flex items-center justify-center
                     rounded-full bg-white text-black md:mr-0
                     py-[14px] sm:py-[16px] md:py-[18px] lg:py-[20px]
                     px-[36px] sm:px-[44px] md:px-[52px] lg:px-[58px]
                     text-[10px] sm:text-[12px] font-[700] tracking-[0.12em] uppercase
                     hover:bg-white/90 transition hover:bg-gradient-to-r hover:from-[#00E5FF] hover:to-[#00FF94]"
        >
          Learn More
        </button>
      </div>
    </div>
  </div>
</section>

   <section className="relative w-full bg-black text-white overflow-hidden">
  {/* BG image */}
  <img
    src="./images/footerbg.png"
    alt="Gradient"
    className="absolute inset-0 w-full h-full object-cover object-left z-0"
  />

  {/* bottom wash */}
  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[180px] sm:h-[220px] md:h-[260px] bg-gradient-to-b from-transparent to-[#0A0F18]" />

  {/* MAIN CONTENT */}
    <motion.div
  className=" p-10 rounded-lg"
  initial="offscreen"
  whileInView="onscreen"
  viewport={{ once: true , amount: 0.2 }}
  variants={divVariants}
>
  <div className="mx-auto max-w-[1120px] px-[10px] sm:px-[20px] md:px-[28px] lg:px-[20px] xl:ml-21 py-[10px] sm:py-[30px] md:py-[10px] lg:py-[10px] xl:py-[110px] mb-16 lg:mb-36 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] sm:gap-[32px] lg:gap-[78px]">
      
      {/* LEFT – headline + CTA */}
      <div className="lg:col-span-6 text-center lg:text-left">
        <h2 className="text-white/95 font-[400]
                       text-[19px] leading-[32px]
                       sm:text-[28px] sm:leading-[38px]
                       md:text-[32px] md:leading-[46px]
                       lg:text-[28px] xl:text-[35px] lg:leading-[43px]">
          Ready to <span className="font-[800]">revolutionise</span>
          <br />
          <span className="whitespace-nowrap">your business communications</span>
          <br />
          <span className="font-[800]">with unrivalled speed?</span>
        </h2>

        <button
          type="button"
          className="mt-[20px] md:ml-5 lg:ml-0 sm:mt-[24px] lg:mt-[28px] inline-flex items-center justify-center
                     rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FF94]
                     text-white h-[46px] sm:h-[50px] lg:h-[54px]
                     px-[32px] sm:px-[42px] lg:px-[54px]
                     text-[11px] sm:text-[12px] font-[700] tracking-[0.14em] uppercase
                     shadow-[0_0_0_1px_rgba(255,255,255,0.06)]
                     hover:opacity-90 transition cursor-pointer"
        >
          Get in touch
        </button>
      </div>

      {/* RIGHT – columns */}
     <div className="lg:col-span-6 mt-10 md:pl-24 lg:pl-8 lg:mt-0">
  <div className="grid grid-cols-1 md:grid-cols-12 gap-[16px] sm:gap-[20px] md:gap-[28px]">
    {/* CONTACT US */}
    <div className="md:col-span-7 text-center md:text-left px-4 sm:px-0">
      <p className="uppercase text-white/40 text-[10px] sm:text-[11px] tracking-[0.14em] sm:tracking-[0.2em]">
        Contact us
      </p>

      <p className="mt-[6px] sm:mt-[10px] text-[15px] sm:text-[18px] leading-[22px] sm:leading-[28px]">
        Optinet UK Limited
      </p>

      <p className="mt-[12px] sm:mt-[16px] text-[11px] sm:text-[17px] uppercase text-white/70">
        Head Office
      </p>
      <p className="mt-[6px] text-[14px] sm:text-[18px] leading-[22px] sm:leading-[28px] text-white/90 break-words">
        Floor 37<br />One Canada Square<br />London E14 5AA
      </p>

      <p className="mt-[12px] sm:mt-[16px] text-[10px] sm:text-[18px] uppercase tracking-[0.12em] sm:tracking-[0.16em] text-white/70">
        Southend
      </p>
      <p className="mt-[6px] text-[14px] sm:text-[17px] leading-[22px] lg:leading-[27px] text-white/90 break-words">
        Skyline Plaza<br />Victoria Avenue<br />Southend<br />Essex SS2 6BB
      </p>

      <a
        href="#"
        className="mt-[14px] sm:pt-[30px] inline-block text-[10px] sm:text-[12px] font-[800] tracking-[0.14em] sm:tracking-[0.18em]
                   uppercase text-white/80 hover:text-white"
      >
        Get directions
      </a>
    </div>

    {/* BUSINESS LINKS */}
    <div className="md:col-span-5 text-center md:text-left px-4 sm:px-0">
      <p className="uppercase text-white/40 text-[10px] sm:text-[10px] tracking-[0.14em] sm:tracking-[0.2em]">
        Business
      </p>
      <ul className="mt-[6px] sm:mt-[10px] uppercase space-y-[6px] sm:space-y-[8px] tracking-wide sm:tracking-wider">
        <li>
          <a href="#" className="text-[13px] sm:text-[15px] text-white hover:text-white/90">
            About us
          </a>
        </li>
        <li>
          <a href="#" className="text-[13px] sm:text-[15px] text-white hover:text-white/90">
            Careers
          </a>
        </li>
        <li>
          <a href="#" className="text-[13px] sm:text-[15px] text-white hover:text-white/90">
            Partners
          </a>
        </li>
        <li>
          <a href="#" className="text-[13px] sm:text-[15px] text-white hover:text-white/90">
            Privacy Policy
          </a>
        </li>
      </ul>
    </div>
  </div>

  {/* Phone & Email */}
  <div className="mt-[32px] sm:mt-[50px] md:mt-[60px] lg:mt-[80px] space-y-[18px] sm:space-y-[26px] text-center md:text-center lg:text-left px-4 sm:px-0">
    <div>
      <p className="uppercase text-white/50 text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em]">
        Phone
      </p>
      <p className="mt-[4px] sm:mt-[6px] text-[15px] sm:text-[18px] md:text-[20px] leading-[22px] sm:leading-[28px] break-words">
        +44 020 3319 3701
      </p>
    </div>
    <div>
      <p className="uppercase text-white/50 text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em]">
        Email
      </p>
      <p className="mt-[4px] sm:mt-[6px] text-[15px] sm:text-[18px] md:text-[20px] leading-[22px] sm:leading-[28px] break-words">
        info@optinet.co.uk
      </p>
    </div>
  </div>
</div>

    </div>
  </div>
  </motion.div>

  {/* FOOTER BOTTOM BAR */}
  <footer className="relative w-full overflow-hidden">
    <div className="absolute top-0 inset-x-0 mx-35  h-px bg-white/15" />
    <div className="w-full">
      <div className="max-w-[1300px] px-[16px] sm:px-[24px] md:px-[30px] py-[24px] sm:py-[28px] md:py-[34px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-[12px] md:gap-0">
          {/* left text */}
          <div className="text-center md:text-left text-white/35 md:pr-40">
            <p className="text-[10px] sm:text-[11px] leading-[18px] sm:leading-[20px]">
              Optinet U.K. Limited registered in England &amp; Wales
            </p>
            <p className="text-[10px] sm:text-[11px] leading-[18px] sm:leading-[20px]">
              Company number 10482483
            </p>
          </div>

          {/* right text */}
          <div className="text-center md:text-right text-white/35 mt-[8px] md:mt-0">
            <p className="text-[10px] sm:text-[11px] leading-[18px] sm:leading-[20px]">
              Copyright Optinet
            </p>
            <p className="text-[10px] sm:text-[11px] leading-[18px] sm:leading-[20px]">
              All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
</section>

    </div>
  );
}

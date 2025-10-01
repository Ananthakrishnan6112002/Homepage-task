// src/components/Navbar.jsx
import React from "react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react"

export default function Homepage() {
  const [open, setOpen] = useState(false);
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
  return (
    <div className="overflow-hidden" >
       <header className="relative z-20 border-b bg-black border-white/10">
      {/* BAR */}
      <div className="flex w-full items-center px-4 py-5 md:px-10">
        {/* Logo */}
        <div className="flex items-center hover:cursor-pointer gap-2 mr-10">
          <img
            src="./images/logo.png"
            alt="Optinet Logo"
            className="size-8 md:size-10 mt-1"
          />
          <span className="font-bold text-xl md:text-3xl text-white tracking-tight">
            Optinet
          </span>
        </div>

        {/* Primary nav (desktop/laptop only) */}
        <nav className="hidden  lg:flex items-center gap-8 text-[0.74rem] tracking-wider mr-20 font-semibold text-white/80">
          <a href="#" className="hover:text-white hover:scale-105  hover:underline  transition flex">
            SOLUTIONS <span className="text-[.5rem] ml-[6px] mt-[2px]">ᐯ</span>
          </a>
          <a href="#" className="hover:text-white hover:scale-105 hover:underline  transition">ZERO-LOSS FAILOVER</a>
          <a href="#" className="hover:text-white hover:scale-105 hover:underline  transition">MULTI-TENANT</a>
          <a href="#" className="hover:text-white hover:scale-105 hover:underline  transition">ENTERPRISE NMI</a>
        </nav>

        {/* Secondary nav (desktop/laptop only) */}
        <div className="hidden lg:flex text-white/80 text-xs font-semibold text-[0.73rem] ml-50 items-center gap-8">
          <a href="#" className="hover:text-white hover:scale-105 hover:underline  transition flex">
            LEARN <span className="text-[.5rem]  ml-[6px] mt-[2px]">ᐯ</span>
          </a>
          <a href="#" className="flex hover:text-white hover:scale-110 hover:underline transition">
            SUPPORT <span className="text-[.5rem]  ml-[6px] mt-[2px]">ᐯ</span>
          </a>
        </div>

        {/* CTA (desktop/laptop only) */}
        <div className="hidden lg:flex items-center ml-5">
          <a
            href="#"
            className="rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FF94] px-8 py-5 text-[0.8rem] tracking-widest text-nowrap font-semibold     hover:bg-white hover:from-white hover:to-white text-white hover:text-black hover:opacity-90 transition"
          >
            MAKE AN ENQUIRY
          </a>
        </div>

        {/* Decorative lines (keep exactly; hide on small to save space) */}
        <div className="ml-20 hidden lg:block hover:cursor-pointer">
          <img src="./images/lines.png" className="size-10" alt="" />
        </div>

        {/* Hamburger (only below lg) */}
        <button
          className="ml-auto lg:hidden text-white"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* MOBILE/TABLET PANEL (only below lg) */}
        <div
  className={`lg:hidden fixed inset-0 z-30 bg-black/80 transition-opacity duration-500
    ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
  onClick={() => setOpen(false)}
>
  <div
    className={`
      absolute right-0 top-0 h-full w-[88%] sm:w-[420px] bg-black border-l border-white/10 p-6 overflow-y-auto
      transform transition-transform duration-500 ease-in-out
      ${open ? "translate-x-0" : "translate-x-full"}
    `}
    onClick={(e) => e.stopPropagation()}
  >
    {/* Close */}
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
        <img src="./images/logo.png" alt="Optinet Logo" className="size-8 mt-1" />
        <span className="font-bold text-2xl text-white tracking-tight">Optinet</span>
      </div>
      <button
        className="text-white/80 hover:text-white"
        aria-label="Close menu"
        onClick={() => setOpen(false)}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    {/* Links */}
    <div className="mt-6 space-y-4">
      <a href="#" className="block text-white/90 text-sm font-semibold">SOLUTIONS</a>
      <a href="#" className="block text-white/90 text-sm font-semibold">ZERO-LOSS FAILOVER</a>
      <a href="#" className="block text-white/90 text-sm font-semibold">MULTI-TENANT</a>
      <a href="#" className="block text-white/90 text-sm font-semibold">ENTERPRISE NMI</a>
      <div className="h-px bg-white/10 my-2" />
      <a href="#" className="block text-white/90 text-sm font-semibold">LEARN</a>
      <a href="#" className="block text-white/90 text-sm font-semibold">SUPPORT</a>
    </div>

    {/* CTA */}
    <a
      href="#"
      className="mt-6 inline-flex w-full justify-center rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FF94] px-6 py-4 text-[0.8rem] tracking-widest font-semibold text-white hover:opacity-90 transition"
    >
      MAKE AN ENQUIRY
    </a>

    {/* Decorative lines */}
    <div className="mt-6">
      <img src="./images/lines.png" className="h-8 w-auto opacity-70" alt="" />
    </div>
  </div>
</div>

        
      </header>
     <div className="
      relative bg-black w-full overflow-hidden
      h-[820px] sm:h-[1100px] lg:h-[1700px]  /* desktop height unchanged */
    ">
      {/* BACKGROUND IMAGE (stays full bleed) */}
      <img
        src="./images/bg1.png"
        alt="Gradient"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />

      {/* FOREGROUND IMAGE (desktop unchanged; scaled/positioned on small screens) */}
      <img
        src="./images/bg.png"
        alt="Main background"
        className="
          relative w-full h-full z-10
          left-0 top-10 sm:top-24 lg:top-30
          scale-105 sm:scale-110 lg:scale-110
          transform rotate-y-20
          object-cover
        "
      />

      {/* BIG BACKGROUND WORDS (desktop unchanged; reposition on small) */}
      <div
        className="
          pointer-events-none absolute z-20
          left-4 right-4 mx-auto px-4 md:px-8
          top-16 sm:top-28 lg:top-44
          max-w-[92%] sm:max-w-[680px] md:max-w-[820px] lg:max-w-7xl
        "
      >
        <div className="select-none text-left tracking-normal mix-blend-screen drop-shadow uppercase">
          <div className="
            text-white/5 font-extrabold leading-[1.1]
            text-[36px] sm:text-[48px] md:text-[89px]
          ">
            Zero-Loss
          </div>
          <div className="
            text-white/5 font-thin leading-[1.1]
            text-[36px] sm:text-[48px] md:text-[89px]
          ">
            Business
          </div>
          <div className="
            text-white/5 font-extrabold leading-[1.1] mb-6 sm:mb-8 md:mb-10
            text-[36px] sm:text-[48px] md:text-[89px]
          ">
            Continuity
          </div>
        </div>
      </div>

      {/* BOTTOM FADE + CENTER TEXT (desktop unchanged; scaled down for small) */}
      <div
        className="
          absolute bottom-0 z-20 w-full
          h-[360px] sm:h-[520px] lg:h-[800px]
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
          mt-10 sm:mt-16 lg:mt-70  /* keep desktop offset */
        ">
          <div className="mx-auto max-w-[980px] px-4 sm:px-6 md:px-8">
            {/* OVERLINE */}
            <div className="pt-[18px] sm:pt-[22px] lg:pt-[26px] flex items-center justify-center gap-2">
              <span className="text-white/70 text-[10px] leading-none">↘︎</span>
              <span className="uppercase text-white/70 tracking-[0.32em] text-[10px] leading-[12px]">
                What we do
              </span>
            </div>

            {/* LINE 1 */}
            <h1 className="
              mt-[14px] sm:mt-[18px] lg:mt-[12px]
              text-center font-light text-white
              text-[26px] leading-[34px]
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
    
 <section className="w-full bg-white py-10 text-black">
      {/* Container */}
      <div className="mx-auto max-w-[1420px] px-4 md:px-8 lg:px-10">
        {/* Overline */}
        <div className="md:py-28 py-20">
          <div className="pt-[34px] flex items-center justify-center gap-[6px]">
            <span className="text-[10px] leading-none text-black/50">↘︎</span>
            <span className="uppercase tracking-[0.32em] text-[10px] leading-[12px] text-black/60">
              Solutions
            </span>
          </div>
          {/* Heading */}
          <div className="mt-[16px] text-center">
            <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[40px] font-[400] text-black/90">
              Productivity solutions that <span className="font-[700] text-black">capitalise</span>
              <br className="hidden md:block" /> on your network <span className="font-[800] text-black">investment</span>
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="mt-[36px] grid grid-cols-1 lg:grid-cols-12 gap-[28px]">
      {/* Left image */}
      <div className="lg:col-span-6">
        <div className="w-full aspect-[4/5] sm:aspect-[4/3.2] md:aspect-[4/4.2] lg:aspect-[2/2.5] overflow-hidden">
          <img
            src="./images/worker.png"
            alt="Technician cabling"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Right column */}
      <div className="lg:col-span-6 flex flex-col mt-10 sm:mt-16 lg:mt-36">
        {/* Connectivity card */}
        <div className="rounded-none p-[18px] md:ml-10 lg:ml-0 md:p-[22px] justify-center flex lg:justify-start ">
          <div className="flex items-start gap-3">
            <ArrowRight className="shrink-0 size-8" />
            <div>
              <h3 className="uppercase tracking-[0.08em] text-[22px] sm:text-[26px] md:text-[29px] leading-[28px] font-[800]">
                Connectivity
              </h3>
              <p className="mt-[8px] text-[13px] sm:text-[14px] leading-[24px] sm:leading-[27px] text-black/60 max-w-[420px]">
                Last mile or first mile, fibre or copper, Ethernet or wireless, 20Mbs
                or “100Gs” – we’ll always find the best-performing connectivity to
                fit your needs and location.
              </p>

              <button
                type="button"
                className="mt-[16px] ml-10 lg:ml-0  inline-flex items-center justify-center rounded-full
                           hover:bg-gradient-to-r hover:from-[#00E5FF] hover:to-[#00FF94]
                           hover:text-black bg-black text-white text-[14px] tracking-wide font-[500]
                           h-[58px] sm:h-[64px] md:h-[70px] px-[36px] sm:px-[44px] md:px-[52px]
                           hover:opacity-90 transition uppercase"
              >
                Learn more
              </button>
            </div>
          </div>
        </div>

        {/* Link list */}
        <nav className="w-full mt-8 sm:mt-10 lg:mt-10 bg-white">
          <div className="border-t border-black/10" />
          <ListRow text="NETWORK TECHNOLOGIES" />
          <ListRow text="MANAGED SERVICES" />
          <ListRow text="CLOUD CONNECTIVITY" last />
        </nav>
      </div>
    </div>

        {/* Bottom spacing to breathe like screenshot */}
        <div className="h-[36px]" />
      </div>
    </section>
      <motion.div
  className="  rounded-lg"
  initial="offscreen"
  whileInView="onscreen"
  viewport={{ once: true , amount: 0.2 }}
  variants={divVariants}
>
    <section className="w-full bg-black text-white py-[100px] md:py-[280px] flex flex-col items-center justify-center text-center ">
      {/* Overline */}
      <div className="flex items-center justify-center gap-[6px] mb-[18px]">
        <span className="text-[12px] leading-none text-white/70">↘︎</span>
        <span className="uppercase tracking-[0.32em] text-[11px] leading-[12px] text-white/70">
          Our Network
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-[28px] md:text-[38px] leading-[40px] font-[400] max-w-[800px]">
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
                     px-[51px] py-[26px] uppercase hover:opacity-90 transition hover:cursor-pointer  hover:bg-gradient-to-b hover:from-white/0 hover:via-white/70 hover:to-white/100"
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
  <div className="mx-auto max-w-[1120px] px-[16px] sm:px-[20px] md:px-[28px]">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] sm:gap-[32px] lg:gap-[40px] items-start">
      {/* LEFT: Image */}
      <div className="lg:col-span-7 flex justify-center lg:justify-start">
        <div className="w-full max-w-[560px]">
          <img
            src="./images/disc.png"
            alt="Team discussion"
            className="w-full hover:scale-105 hover:shadow-gray-600 transition-transform duration-200 shadow-2xl h-auto sm:w-[480px] sm:h-[480px] md:w-[520px] md:h-[520px] lg:w-[600px] lg:h-[600px] object-cover"
          />
        </div>
      </div>

      {/* RIGHT: Text + CTA */}
      <div className="lg:col-span-5 lg:pl-[24px] mt-10 sm:mt-14 md:mt-16 lg:mt-26 text-center lg:text-left">
        {/* Overline */}
        <div className="flex items-center justify-center lg:justify-start gap-[6px] mb-[12px] sm:mb-[14px]">
          <span className="text-[9px] sm:text-[10px] leading-none text-black/60">↘︎</span>
          <span className="uppercase tracking-[0.32em] text-[9px] sm:text-[10px] leading-[12px] text-black/60">
            About us
          </span>
        </div>

        {/* Heading */}
        <h3 className="text-[22px] leading-[30px] sm:text-[28px] sm:leading-[38px] md:text-[32px] md:leading-[42px] lg:text-[36px] lg:leading-[44px] font-[400] text-black/90 max-w-[520px] mx-auto lg:mx-0">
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
          className="mt-[22px] sm:mt-[26px] lg:mt-[28px] inline-flex items-center justify-center
                     rounded-full bg-black text-white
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

     <section className="relative w-full h-[92vh] min-h-[560px] bg-black overflow-hidden">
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
                       h-[46px] px-[28px]
                       text-[11px] font-[700] tracking-[0.12em] uppercase
                       hover:bg-white transition  hover:from-[#00E5FF] hover:bg-gradient-to-r hover:to-[#00FF94]"
          >
            Read More
          </button>
        </div>
      </div>
    </section>
<section className="w-full bg-black py-[60px] sm:py-[80px] md:py-[120px] lg:py-[180px]">
  <div className="mx-auto max-w-[1420px] px-[16px] lg:ml-30 sm:px-[20px] md:px-[40px]">
    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-[40px] sm:gap-[60px] md:gap-[80px] lg:gap-[120px]">
      
      {/* LEFT IMAGE */}
      <div className="lg:col-span-6 flex justify-center">
        <img
          src="./images/men.png" 
          alt="Network technician"
          className="w-[400px] hover:scale-105 hover:shadow-gray-600 transition-transform duration-200 shadow-2xl md:w-[700px] lg:w-[600px] 
                     h-[370px] md:h-[660px] object-cover"
        />
      </div>

      {/* RIGHT CONTENT */}
      <div className="lg:col-span-6 text-center lg:text-left mt-10 lg:mt-0">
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
          className="mt-[22px] sm:mt-[26px] lg:mt-[28px] inline-flex items-center justify-center
                     rounded-full bg-white text-black mr-5 md:mr-0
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
  <div className="mx-auto max-w-[1120px] px-[16px] sm:px-[20px] md:px-[28px] py-[10px] sm:py-[30px] md:py-[88px] lg:py-[110px] mb-16 lg:mb-36 relative z-10">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[28px] sm:gap-[32px] lg:gap-[48px]">
      
      {/* LEFT – headline + CTA */}
      <div className="lg:col-span-6 text-center lg:text-left">
        <h2 className="text-white/95 font-[400]
                       text-[22px] leading-[32px]
                       sm:text-[28px] sm:leading-[38px]
                       md:text-[32px] md:leading-[46px]
                       lg:text-[34px] lg:leading-[43px]">
          Ready to <span className="font-[800]">revolutionise</span>
          <br />
          <span className="whitespace-nowrap">your business communications</span>
          <br />
          <span className="font-[800]">with unrivalled speed?</span>
        </h2>

        <button
          type="button"
          className="mt-[20px] sm:mt-[24px] lg:mt-[28px] inline-flex items-center justify-center
                     rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FF94]
                     text-white h-[46px] sm:h-[50px] lg:h-[54px]
                     px-[32px] sm:px-[42px] lg:px-[54px]
                     text-[11px] sm:text-[12px] font-[700] tracking-[0.14em] uppercase
                     shadow-[0_0_0_1px_rgba(255,255,255,0.06)]
                     hover:opacity-90 transition"
        >
          Get in touch
        </button>
      </div>

      {/* RIGHT – columns */}
      <div className="lg:col-span-6 mt-10 md:pl-24 lg:pl-0 lg:mt-0">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[20px] sm:gap-[24px] md:gap-[28px]">
          
          {/* CONTACT US */}
          <div className="md:col-span-7 text-center md:text-left">
            <p className="uppercase text-white/70 text-[10px] sm:text-[11px] tracking-[0.28em]">Contact us</p>
            <p className="mt-[8px] sm:mt-[10px] text-[16px] sm:text-[17px] leading-[24px] sm:leading-[28px]">Optinet UK Limited</p>

            <p className="mt-[16px] text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-white/70">
              Head Office
            </p>
            <p className="mt-[6px] text-[15px] sm:text-[16px] leading-[24px] text-white/90">
              Floor 37<br />One Canada Square<br />London E14 5AA
            </p>

            <p className="mt-[16px] text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-white/70">
              Southend
            </p>
            <p className="mt-[6px] text-[15px] sm:text-[16px] leading-[24px] text-white/90">
              Skyline Plaza<br />Victoria Avenue<br />Southend<br />Essex SS2 6BB
            </p>

            <a
              href="#"
              className="mt-[16px] sm:mt-[18px] inline-block text-[10px] sm:text-[11px] font-[800] tracking-[0.18em]
                         uppercase text-white/80 hover:text-white"
            >
              Get directions
            </a>
          </div>

          {/* BUSINESS LINKS */}
          <div className="md:col-span-5 text-center md:text-left">
            <p className="uppercase text-white/70 text-[10px] sm:text-[11px] tracking-[0.28em]">Business</p>
            <ul className="mt-[8px] sm:mt-[10px] space-y-[6px] sm:space-y-[8px]">
              <li><a href="#" className="text-[14px] sm:text-[15px] text-white hover:text-white/90">About us</a></li>
              <li><a href="#" className="text-[14px] sm:text-[15px] text-white hover:text-white/90">Careers</a></li>
              <li><a href="#" className="text-[14px] sm:text-[15px] text-white hover:text-white/90">Partners</a></li>
              <li><a href="#" className="text-[14px] sm:text-[15px] text-white hover:text-white/90">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Phone & Email */}
        <div className="mt-[40px] sm:mt-[50px] md:mt-[60px] lg:mt-[80px] space-y-[20px] sm:space-y-[26px] text-center md:text-left">
          <div>
            <p className="uppercase text-white/50 text-[10px] sm:text-[11px] tracking-[0.24em]">Phone</p>
            <p className="mt-[4px] sm:mt-[6px] text-[16px] sm:text-[18px] md:text-[20px] leading-[24px] sm:leading-[28px]">
              +44 020 3319 3701
            </p>
          </div>
          <div>
            <p className="uppercase text-white/50 text-[10px] sm:text-[11px] tracking-[0.24em]">Email</p>
            <p className="mt-[4px] sm:mt-[6px] text-[16px] sm:text-[18px] md:text-[20px] leading-[24px] sm:leading-[28px]">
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
    <div className="absolute top-0 inset-x-0 h-px bg-white/15" />
    <div className="w-full">
      <div className="max-w-[1300px] px-[16px] sm:px-[24px] md:px-[30px] py-[24px] sm:py-[28px] md:py-[34px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 items-start gap-[12px] md:gap-0">
          {/* left text */}
          <div className="text-center md:text-left text-white/20 md:pr-40">
            <p className="text-[10px] sm:text-[11px] leading-[18px] sm:leading-[20px]">
              Optinet U.K. Limited registered in England &amp; Wales
            </p>
            <p className="text-[10px] sm:text-[11px] leading-[18px] sm:leading-[20px]">
              Company number 10482483
            </p>
          </div>

          {/* right text */}
          <div className="text-center md:text-right text-white/25 mt-[8px] md:mt-0">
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

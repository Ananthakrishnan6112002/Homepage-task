import React, { useState } from "react";   

const Navbar = ({ scrollToSolutions }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative z-20 border-b bg-black pb-1 border-white/10">
      {/* BAR */}
      <div className="flex w-full items-center px-4 py-2  sm:py-3 md:py-4 lg:py-6 md:px-10 xl:px-8 2xl:px-5">
        {/* Logo */}
        <div className="flex items-center hover:cursor-pointer gap-2 mr-6 lg:mr-8 xl:mr-12 2xl:mr-10">
          <img
            src="./images/logo.png"
            alt="Optinet Logo"
            className="size-8 md:size-10 mt-1"
          />
          <span
            className="
              font-[1000] text-xl
              lg:text-[20px]   /* smaller for lg to prevent wrapping */
              xl:text-[26px]   /* unchanged */
              2xl:text-[32px]  /* unchanged */
              text-white tracking-tight
            "
          >
            Optinet
          </span>
        </div>

        {/* Primary nav */}
        <nav
          className="
            hidden lg:flex items-center
            gap-5 lg:gap-4 xl:gap-8 2xl:gap-8
            text-[10.5px] lg:text-[8.8px] xl:text-[11.5px] 2xl:text-[11.8px]
            tracking-widest mr-8 lg:mr-10 xl:mr-20 2xl:mr-20
            font-semibold text-white/100
          "
        >
          <button
            onClick={scrollToSolutions}
            className="hover:text-white hover:cursor-pointer hover:scale-105 hover:underline transition flex"
          >
            SOLUTIONS <span className="text-[.5rem] ml-[6px] mt-[2px]">ᐯ</span>
          </button>
          <a href="#" className="hover:text-white hover:scale-105 hover:underline transition">
            ZERO-LOSS FAILOVER
          </a>
          <a href="#" className="hover:text-white hover:scale-105 hover:underline transition">
            MULTI-TENANT
          </a>
          <a href="#" className="hover:text-white hover:scale-105 hover:underline transition">
            ENTERPRISE NMI
          </a>
        </nav>

        {/* Secondary nav */}
        <div
          className="
            hidden lg:flex items-center
            text-white/100 font-semibold tracking-widest
            text-[10.5px] lg:text-[8.8px] xl:text-[11.5px] 2xl:text-[11.8px]
            lg:ml-8 xl:ml-20 2xl:ml-36
            gap-5 lg:gap-6 xl:gap-8
          "
        >
          <a href="#" className="hover:text-white hover:scale-105 hover:underline transition flex">
            LEARN <span className="text-[.5rem] ml-[6px] mt-[2px]">ᐯ</span>
          </a>
          <a href="#" className="flex hover:text-white hover:scale-110 hover:underline transition">
            SUPPORT <span className="text-[.5rem] ml-[6px] mt-[2px]">ᐯ</span>
          </a>
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center ml-4 lg:ml-6 xl:ml-8 2xl:ml-9">
          <a
            href="#"
            className="
              rounded-full bg-gradient-to-r from-[#00E5FF] to-[#00FF94]
              px-6 lg:px-3 xl:px-9 2xl:px-10
              py-[18px] lg:py-[15px] xl:py-[21px] 2xl:py-[22px]
              text-[0.7rem] lg:text-[0.72rem] xl:text-[0.78rem] 2xl:text-[0.8rem]
              tracking-widest text-nowrap font-medium
              hover:bg-white hover:from-white hover:to-white text-white hover:text-black hover:opacity-90 transition
            "
          >
            MAKE AN ENQUIRY
          </a>
        </div>

        {/* Decorative lines */}
        <div className="hidden lg:block hover:cursor-pointer lg:ml-4 xl:ml-10 2xl:ml-22">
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
        className={`lg:hidden fixed inset-0 z-30 bg-black/80 transition-opacity duration-500 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
      >
        <div
          className={`absolute right-0 top-0 h-full w-[88%] sm:w-[420px] bg-black border-l border-white/10 p-6 overflow-y-auto transform transition-transform duration-500 ease-in-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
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
           
             <button
            onClick={()=>{scrollToSolutions();setOpen(false)}}
            className="block text-white/90 text-sm font-semibold"
          >
            SOLUTIONS 
          </button>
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
  )
}

export default Navbar;

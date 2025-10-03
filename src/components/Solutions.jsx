import React, { useState, forwardRef } from "react";
import { ArrowRight } from "lucide-react";

const Solutions = forwardRef((props, ref) => {
  const [active, setActive] = useState("Connectivity");

  // Data for each solution
  const solutions = {
    Connectivity: {
      title: "Connectivity",
      desc: "Last mile or first mile, fibre or copper, Ethernet or wireless, 20Mbs or “100Gs” – we’ll always find the best-performing connectivity to fit your needs and location.",
      img: "./images/worker.png",
    },
    "NETWORK TECHNOLOGIES": {
      title: "Network Technologies",
      desc: "Advanced networking technologies that deliver scalability, performance, and resilience for your business-critical systems.",
      img: "./images/network.webp",
    },
    "MANAGED SERVICES": {
      title: "Managed Services",
      desc: "We manage and monitor your IT and network infrastructure so you can focus on your business goals stress-free.",
      img: "./images/services.jpg",
    },
    "CLOUD CONNECTIVITY": {
      title: "Cloud Connectivity",
      desc: "Reliable and secure cloud connectivity solutions that seamlessly integrate your enterprise with modern cloud platforms.",
      img: "./images/cloud.jpg",
    },
  };

  return (
    <section ref={ref} className="w-full bg-white 2xl:pb-12  text-black">
      <div className="mx-auto max-w-[1420px] px-4 md:px-8 lg:px-10">
        {/* Overline */}
        <div className="md:py-26 py-20 ">
          <div className="pt-[34px] flex items-center justify-center gap-[6px]">
            <span className="text-[10px] leading-none text-black/50">↘︎</span>
            <span className="uppercase tracking-[0.2em] text-[10px] leading-[12px] font-bold text-black/100">
              Solutions
            </span>
          </div>

          {/* Heading */}
          <div className="mt-[16px] text-center">
            <h2 className="text-[28px] leading-[36px] md:text-[40px] md:leading-[59px]  font-[400] text-black/90">
              Productivity solutions that{" "}
              <span className="font-[700] text-black">capitalise</span>
              <br className="hidden md:block" /> on your network{" "}
              <span className="font-[800] text-black">investment</span>
            </h2>
          </div>
        </div>

        {/* Content */}
        <div className="mt-[20px] grid grid-cols-1 2xl:pl-6 lg:grid-cols-12 gap-[0px] md:gap-[28px]">
          {/* Left image */}
          <div className="lg:col-span-6">
            <div className="w-full aspect-[4/5] sm:aspect-[4/3.2] md:aspect-[4/3] lg:aspect-[2/2.5] overflow-hidden">
              <img
                src={solutions[active].img}
                alt={solutions[active].title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-6 md:ml-8 flex flex-col mt-10 sm:mt-16 lg:mt-32">
            {/* Card */}
            <div className="rounded-none p-[10px] md:ml-10 lg:ml-0 md:p-[22px] justify-center flex lg:justify-start">
              <div className="flex items-start gap-3">
                <ArrowRight className="shrink-0 size-8" />
                <div>
                  <h3 className="uppercase tracking-[0.08em] text-[22px] sm:text-[26px] md:text-[29px] leading-[28px] font-[800]">
                    {solutions[active].title}
                  </h3>
                  <p className="mt-[8px] text-[13px] sm:text-[14px] leading-[24px] sm:leading-[27px] text-black/60 max-w-[420px]">
                    {solutions[active].desc}
                  </p>

                  <button
                    type="button"
                    className="mt-[16px] sm:ml-9  xs:ml-8  md:ml-14 lg:ml-0 inline-flex items-center justify-center rounded-full
                      hover:bg-gradient-to-r hover:from-[#00E5FF] hover:to-[#00FF94]
                      hover:text-black bg-black text-white text-[14px] tracking-wide font-[500]
                      h-[58px] sm:h-[64px] md:h-[70px] px-[36px] sm:px-[44px] md:px-[52px]
                      hover:opacity-90 transition uppercase hover:cursor-pointer"
                  >
                    Learn more
                  </button>
                </div>
              </div>
            </div>

            {/* Link list */}
            <nav className="w-full mt-8 sm:mt-10 lg:mt-10 bg-white">
              <div className="border-t border-black/10" />
              {Object.keys(solutions).map((key, i) => (
                <button
                  key={i}
                  onClick={() => setActive(key)}
                  className={`flex items-center justify-center lg:justify-start w-full select-none
                    lg:px-[24px] lg:pl-[30px] cursor-pointer h-[64px] pr-5 lg:pr-0 
                    text-gray-600 uppercase tracking-[0.02em]
                    md:text-[30px] sm:text-[26px]  text-[20px] leading-[28px] font-[400]
                    border-b border-black/10
                    transition ${
                      active === key ? "font-[700] text-black" : "text-black/90"
                    }`}
                >
                  {key}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="h-[36px]" />
      </div>
    </section>
  );
});

export default Solutions;

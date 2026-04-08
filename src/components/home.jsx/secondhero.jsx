import { useEffect, useRef } from "react";

function SecondHero(){
  const section1Ref = useRef(null);
  const image1Ref = useRef(null);
  const section2Ref = useRef(null);
  const image2Ref = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const show = (el) => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0) scale(1) translateX(0)";
    };

    const showPath = (el) => {
      el.style.strokeDashoffset = "0";
    };

    const observe = (ref, callback) => {
      if (!ref.current) return;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              callback(e.target);
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      io.observe(ref.current);

      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight) callback(ref.current);

      return io;
    };

    const observers = [
      observe(section1Ref, show),
      observe(image1Ref, show),
      observe(section2Ref, show),
      observe(image2Ref, show),
      observe(pathRef, showPath),
    ];

    return () => observers.forEach((io) => io && io.disconnect());
  }, []);
    return(
        <>
            <div className=" px-12 py-10 relative overflow-hidden min-h-[700px]" style={{marginTop:"12rem"}}>

      {/* Section 1 */}
      <div 
      ref={section1Ref}
      className="flex flex-col md:flex-row justify-around items-start " 
      style={{marginBottom:"4rem", opacity:0, transform:"translateY(48px)", transition:"opacity 0.7s ease, transform 0.7s ease"}}>
        <div className=" fontstyle max-w-sm pt-10">
          <h1 className="text-4xl font-semibold leading-tight">

        
        <span className="relative inline-block">
          Tomorrow
          
          {/* Yellow underline */}
          <span className="absolute left-0 bottom-1 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
          <span className="absolute left-0 bottom-1 top-11 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
        </span>
         {" "} should

        <br />
        be better than {""}

        <span className="bg-green-200 px-3 py-1 rounded-full">
          today
        </span>

      </h1>

      <p className="mt-4 text-gray-600 text-sm">
        We are a team of strategists, designers, communicators, researchers.
        Together, we believe that progress only happens when you refuse to play things safe.
      </p>

      <span className=" mt-5 text-xs flex items-center gap-2 cursor-pointer">
            Read more <span className="inline-block w-14 h-px bg-black" />
          </span>
        </div>

        <div
         ref={image1Ref}
         className="relative w-64 h-64 flex-shrink-0" 
        style={{opacity:0, transform:"scale(0.88) translateX(32px)", transition:"opacity 0.75s ease 0.2s, transform 0.75s ease 0.2s"}}>
          <div className="absolute top-10 left-45 w-20 h-20 bg-[#e85c5c] rotate-[15deg]" />
          <div className="w-60 h-60 rounded-full overflow-hidden relative z-10 mt-5">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&q=80"
              className="w-full h-full object-cover"
              alt="meeting"
            />
          </div>
        </div>
      </div>

      {/* Threaded SVG connector */}
      <svg className="absolute inset-5 w-full h-full pointer-events-none z-0"
        viewBox="10 0 840 700" preserveAspectRatio="none">
        <path
          ref={pathRef}
          d="M 520 240 C 520 400, 320 380, 200 520"
          fill="none" stroke="#e85c5c" strokeWidth="1"
          strokeDasharray="6 4"
          style={{strokeDashoffset: 300, transition:"stroke-dashoffset 1.2s ease 0.5s"}}
        />
      </svg>

      {/* Section 2 */}
      <div 
      ref={section2Ref}
      className="flex flex-col md:flex-row justify-around items-start "
      style={{opacity:0, transform:"translateY(48px)", transition:"opacity 0.7s ease, transform 0.7s ease"}} >
        
         <div 
          ref={image2Ref}
         className="relative w-64 h-64 flex-shrink-0" 
         style={{opacity:0, transform:"scale(0.88) translateX(-32px)", transition:"opacity 0.75s ease 0.25s, transform 0.75s ease 0.25s"}}>
          <div className="absolute top-2 right-40 w-0 h-0 border-l-[60px] border-r-[60px] border-b-[90px] border-l-transparent border-r-transparent border-b-[#e85c5c]" />
          
          <div className="w-60 h-60 rounded-full overflow-hidden relative z-10">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80"
              className="w-full h-full object-cover"
              alt="working"
            />
            
          </div>
          <div className="absolute top-45 bottom-0 left-35 w-0 h-0 border-l-[70px] border-r-[70px] border-b-[90px] border-l-transparent border-r-transparent border-b-[#e85c5c] z-20" />
          
        </div>
        
        

        <div className="max-w-sm pt-5">
          <h2 className=" fontstyle text-4xl font-semibold leading-snug mb-2">
            <span className="bg-green-200 px-3 py-1 rounded-full">See</span> how we can <br />
            help you {" "}
            <span className="relative inline-block">
             progress
          
            {/* Yellow underline */}
            <span className="absolute left-0 bottom-1 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
            <span className="absolute left-0 bottom-1 top-11 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-sm mb-5">
            We add a layer of fearless insights and action that allows change makers to
            accelerate their progress in areas such as brand, design digital, comms and
            social research.
          </p>
          <span className="text-xs flex items-center gap-2 cursor-pointer">
            Read more <span className="inline-block w-14 h-px bg-black" />
          </span>
        </div>
      </div>
    </div>

    {/* {third section} */}


        <div className=" mt-10 relative sm:px-8 md:px-16 py-16 md:py-24 overflow-hidden">


      {/* Heading */}
      <h1 className=" fontstyle text-4xl md:text-5xl font-semibold leading-tight max-w-xl">
        
        What we{" "}
        <span className="bg-green-200 px-2 rounded-full">can</span> <br />
       
        
        {/* Yellow underline */}
        <span className="relative inline-block ml-2">offer
          <span className="absolute left-0 bottom-1 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
          <span className="absolute left-0 bottom-3 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
        </span>
        {" "}you!

      </h1>

      {/* Divider */}
      <div className="border-t border-gray-300 mt-10"></div>

      {/* List */}
      <div className="mt-6 md:mt-10 space-y-6">

        {/* Item 1 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-300 pb-4 gap-2 md:gap-0">
          <div className="text-xs sm:text-sm text-gray-800 md:w-1/4">
            Office of multiple interest content
          </div>
          <div className="fontstyle text-lg sm:text-xl md:text-2xl md:w-2/4 md:text-center">
            Colaborative & partnership
          </div>
          <div className="md:w-1/4 md:text-right text-lg">→</div>
        </div>

        {/* Item 2 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-300 pb-4 gap-2 md:gap-0">
          <div className="text-xs sm:text-sm text-gray-800 md:w-1/4">
            The hanger US Air force digital experimental
          </div>
          <div className="fontstyle text-lg sm:text-xl md:text-2xl md:w-2/4 md:text-center">
            We talk about our weight
          </div>
          <div className="md:w-1/4 md:text-right text-lg">→</div>
        </div>

        {/* Item 3 */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-300 pb-4 gap-2 md:gap-0">
          <div className="text-xs sm:text-sm text-gray-800 md:w-1/4">
            Delta faucet content, social, digital
          </div>
          <div className="fontstyle text-lg sm:text-xl md:text-2xl md:w-2/4 md:text-center">
            Piloting digital confidence
          </div>
          <div className="md:w-1/4 md:text-right text-lg">→</div>
        </div>

      </div>

    </div>

    {/* 4 section */}

        <div className="mt-10 flex flex-col justify-center gap-4 items-center md:flex-row">
            <div className="w-1/3 ">
                <img src="/sideimage1.png" className=" w-full object-cover"/>
            </div>
             <div className="md:w-1/2 flex flex-col gap-8 items-center justify-center px-4 ">
                
                
                        <h1 className=" fontstyle text-center text-3xl md:text-5xl font-semibold leading-tight max-w-xl">
                            <span className="bg-[#D7EEDD] px-2 rounded-full">What</span> our customers <br />
                            says 
                        
                            
                            {/* Yellow underline */}
                            <span className="relative inline-block ml-2">About Us
                            <span className="absolute left-0 bottom-1 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
                            <span className="absolute left-0 bottom-3 w-full h-[4px] bg-yellow-400 -z-10 rotate-[-2deg]"></span>
                            </span>
                            

                    </h1>

                <div className="bg-[#D7EEDD] relative  text-sm rounded-xl p-8 md:p-10 text-gray-800 text-base md:text-lg leading-relaxed">
                    
                <span className="absolute top-8 left-8 text-[#d1d5db] text-7xl font-serif select-none">
                        “
                    </span>

                        {/* Testimonial Text */}
                        <p className="text-center text-[#4b5563] text-xl md:text-2xl leading-relaxed font-normal px-6">
                        Elementum delivered the site with inthe timeline as they requested. 
                        Inthe end, the client found a 50% increase in traffic with in days 
                        since its launch. They also had an impressive ability to use 
                        technologies that the company hasn't used, which have also 
                        proved to be easy to use and reliable
                        </p>

                        {/* Closing Quote */}
                        <span className="absolute bottom-4 right-8 text-[#d1d5db] text-7xl font-serif select-none rotate-180">
                        “
                        </span>
                </div>
                

            
            </div>
            <div className="w-1/4 md:w-1/3">
                <img src="/sideimage2.png" className="w-full h-full  object-cover "/>
            </div>

        </div>
    </>
    )
}
export default SecondHero
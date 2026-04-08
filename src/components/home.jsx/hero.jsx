import SemiSphereCom from "../ui/semisphere";

function HeroCom() {
  return (
    <>
        <div className="absolute left-0 top-1/2 -translate-y-1/2">
      
      {/* Black curve */}
      <div className="relative w-[120px] h-[250px]">
        <div className="absolute right-0 w-[60px] h-full border-r-[5px] border-black rounded-r-full"></div>
        <div className="absolute left-0 w-[60px] h-full border-l-[5px] border-red-400 rounded-l-full"></div>
      </div>

    </div>
      <div className=" w-full relative flex items-center justify-center px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20 py-10 md:py-16 overflow-hidden" style={{marginTop:"4rem"}}>
         {/* for hemicircle */}
            <div className="absolute left-[90%] top-[40%] rotate-[300deg]">
            <div className="w-[140px] h-[70px] overflow-hidden">
            <div className="w-[140px] h-[140px] bg-purple-500 rounded-full -mt-[70px]"></div>
            </div>
          </div>
        <div className="max-w-7xl mx-auto text-center flex flex-col items-center gap-6">
          {/* Main Heading */}
          <div className="fontstyle text-black font-light leading-[0.9] tracking-[-0.03em]">
            <h1 className="text-[3rem] sm:text-[2rem] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] flex flex-wrap items-center gap-x-4 gap-y-2">
              <span>The</span>

              <span className="relative inline-block">
                thinkers
                <span className="absolute left-0 bottom-1 md:bottom-2 w-full h-[4px] md:h-[5px] bg-[#f2b63d] rounded-full rotate-[-1deg]"></span>
                <span className="absolute left-2 bottom-[-8px] md:bottom-[-10px] w-[95%] h-[4px] md:h-[5px] bg-[#f2b63d] rounded-full rotate-[2deg]"></span>
              </span>

              <span>and</span>
            </h1>

            <h1 className="text-[3rem] sm:text-[2rem] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
              <span>doers</span>

              <span>were</span>ch

              <span className="relative inline-block">
                anging
                <span className="absolute inset-0 bg-pink-300/60 rounded-full -z-10 scale-x-110 scale-y-125"></span>
              </span>
            </h1>

            <h1 className="text-[3rem] sm:text-[2rem] md:text-[4rem] lg:text-[5rem] xl:text-[6rem] flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
              <span>the</span>

              <span className="relative inline-block px-6 md:px-8 py-1">
                <span className="absolute inset-0 bg-green-200/70 rounded-full -z-10"></span>
                status
              </span>

              <span>Quo</span>

              <span>with</span>
            </h1>
          </div>
          

          {/* Subtext */}
          <p className="mt-10 md:mt-14 max-w-3xl text-base sm:text-lg md:text-xl text-gray-800 font-light leading-relaxed">
            We are a team of strategists, designers, communicators, and
            builders. Together, we create powerful experiences that blend
            creativity, innovation, and purpose.
          </p>
        </div>
        
      </div>
      <div style={{marginTop:"5rem"}}>
      <img src="/image1.png" alt="image" className="w-full bg-cover" />
    </div>
    </>
  );
}
export default HeroCom;

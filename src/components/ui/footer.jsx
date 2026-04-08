function FooterCom(){
    return(
        <>
            <div className=" relative flex flex-col gap-14 items-center bg-[#B8CBBE] px-6 md:px-16 py-16 overflow-hidden"style={{marginTop:"10rem"}} >

      
      <div className="absolute right-[5%] top-[20%] rotate-[120deg]">
        <div className="w-[140px] h-[70px] overflow-hidden">
          <div className="w-[140px] h-[140px] bg-purple-500 rounded-full -mt-[70px]"></div>
        </div>
      </div>

      
      <div className="absolute top-0 left-1/2 -translate-x-1/2">
      <svg width="120" height="80" viewBox="0 0 120 80">
        
        {/* First curve */}
        <path
          d="M10 50 Q 40 40, 60 10"
          stroke="#e85c5c"
          strokeWidth="2"
          fill="transparent"
        />

        {/* Second curve */}
        <path
          d="M40 0 Q 70 30, 90 0"
          stroke="#e85c5c"
          strokeWidth="2"
          fill="transparent"
        />

      </svg>
    </div>

      <div className="flex justify-center" style={{marginTop:"5rem"}}>
      <div className="fontstyle flex flex-col items-center gap-8 text-center max-w-3xl mx-auto" >
        <h2 className="text-4xl md:text-5xl font-semibold leading-tight text-center">
          Subscribe to <br /> our newsletter
        </h2>

        <p className="text-sm mt-4 text-gray-700">
          To make your stay special and even more memorable
        </p>

        <button className="text-center w-50 h-12 bg-black text-white px-6 py-3 rounded-full hover:scale-105 transition">
          Subscribe Now
        </button>
      </div>
      </div>

      
     <div className="w-270 h-0.5 bg-gray-500   "></div>

      {/* Footer Links */}
      <div className="w-full ">
      <div className="flex justify-around ">

        {/* Company */}
        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="space-y-2">
            <li>Home</li>
            <li>Studio</li>
            <li>Service</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* Terms */}
        <div>
          <h4 className="font-semibold mb-4">Terms & Policies</h4>
          <ul className="space-y-2">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
            <li>Explore</li>
            <li>Accessibility</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold mb-4">Follow Us</h4>
          <ul className="space-y-2">
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>Youtube</li>
            <li>Twitter</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <ul className="space-y-2">
            <li>1498w Fulton ste, STE 2D Chicago, IL 63867.</li>
            <li>(123) 456789000</li>
            <li>info@elementum.com</li>
          </ul>
        </div>

      </div>
      </div>

      {/* Bottom */}
      <div className="mt-5rem text-center text-xs text-gray-600 ">
        ©2023 Elementum. All rights reserved
      </div>

    </div>
        </>
    )
}
export default FooterCom
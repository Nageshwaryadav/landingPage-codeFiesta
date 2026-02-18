import {Menu} from "lucide-react"
import {X} from "lucide-react"
import {useState} from "react"

function Navbar ({scrolled}){
    const [mobileMenu,setMobileMenu] = useState()
    return  (
        <>
        <nav className={`fixed top-0 w-full z-50 transition-all 
         duration-300 ${scrolled ? "bg-blue-800/20 backdrop-blur-lg border-b border-blue-700":"bg-blue-800/20 backdrop-blur-sm"}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
                <div className="flex items-center space-x-1 group cursor-pointer" >
                 <div>
                    <img src="/logo.png" 
                    alt="CodeFiesta" 
                    className="w-10 h-10 sm:w-12 sm:h-12 font-medium" />
                 </div>
                 <span className="font-medium" >
                    <span className="text-white">Code</span>
                    <span className="text-blue-400">Fiesta</span>
                 </span>
                 </div>

                 {/* Nav Links */}
                 <div className="hidden md:flex items-center space-x-6 lg:space-x-8" >
                    <a href="#features" className="text-gray-300 hover:text-white text-sm lg:text-base" >
                        Features
                    </a>
                    <a href="#pricing" className="text-gray-300 hover:text-white text-sm lg:text-base" >
                        Pricing
                    </a>
                    <a href="#testimonials" className="text-gray-300 hover:text-white text-sm lg:text-base" >
                        Testimonials
                    </a>
                 </div>
                 <button className="md:hidden p-2 text-gray-300 hover:text-white" 
                    onClick={() => setMobileMenu((prev) =>!prev)} >
                    { mobileMenu ? 
                    (<X className=" w-5 h-5 sm:h-6 sm:w-6" />):(   
                    <Menu  className="w-5 h-5 sm:w-6 sm:h-6 " />
                    )
                    }
                 </button>
              </div>
            </div>
            {mobileMenu && (
                <div className="md:hidden bg-blue-800/95 backdrop-blur-lg border-t border-blue-800 animate-in slide-in-from-top duaration-300 " >
                   <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4" >
                    <a href="#features" onClick={() => setMobileMenu(false)} className="block text-gray-300 hover:text-white text-sm lg:text-base" >
                        Features
                    </a>
                    <a href="#pricing" onClick={() => setMobileMenu(false)} className="block text-gray-300 hover:text-white text-sm lg:text-base" >
                        Pricing
                    </a>
                    <a href="#testimonials" onClick={() => setMobileMenu(false)} className="block text-gray-300 hover:text-white text-sm lg:text-base" >
                        Testimonials
                    </a>
                 </div> 
                </div>
            )}
        </nav>
        
        </>
    )
}


export default Navbar
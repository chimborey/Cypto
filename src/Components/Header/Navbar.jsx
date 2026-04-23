import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // --> Link component for navigation
import Scorpion from '../../assets/Scorpion.jpg'; // --> Logo image
import { CiMenuFries } from "react-icons/ci"; // --> Menu icon
import { MdOutlineCloseFullscreen } from "react-icons/md"; // --> Close menu icon
export default function Navbar() {
      // scrolled
      const [scrolled, setScrolled] = useState(false);
      useEffect(() => {
            const handleScroll = () => {
                  setScrolled(window.scrollY > 50);
            }
            window.addEventListener("scroll", handleScroll);
            return () => {
                  window.removeEventListener("scroll", handleScroll);
            }
      })
      // menuList
      const menuList = [
            { name: 'Why Crypto', path: '/why-crypto' },
            { name: 'Benefits', path: '/benefits' },
            { name: 'Services', path: '/services' },
            { name: 'Features', path: '/features' },
            { name: 'FAQs', path: '/faqs' },
      ]
      // clickmenu
      const [clickMenu, setClickMenu] = useState(false);
      return (
            <section className={` w-full fixed top-0 left-0 z-50 shadow-md shadow-gray-200 backdrop-blur-3xl ${scrolled ? "" : "bg-transparent"}`}>
                  <nav className=" container h-14 flex justify-between items-center">
                        {/* logo */}
                        <Link to={'/'} className=" flex items-center gap-1">
                              <img src={Scorpion} alt="Scorpion" className="w-12 h-12 rounded-full" />
                              <h3 className=" text-2xl font-bold text-white capitalize">cyp<span className=" text-yellow-500">to</span></h3>
                        </Link>
                        {/* menu */}
                        <div className=" py-14 hidden md:block">
                              <div className=" flex justify-between items-center gap-7">
                                    {menuList.map((item, index) => (
                                          <Link key={index} to={item.path} className=" text-white hover:text-yellow-500 transition-colors duration-300">
                                                {item.name}
                                          </Link>
                                    ))}
                              </div>
                        </div>
                        {/* btn */}
                        <div className=" flex items-center gap-3">
                              <button className="  py-1.5 px-4 rounded-lg border-white text-white border capitalize hover:bg-yellow-500 hover:border-yellow-500 transition-colors duration-300">
                                    book now
                              </button>
                              <button className=" text-white font-bold md:hidden" onClick={() => setClickMenu(!clickMenu)}>
                                    {
                                          clickMenu ?
                                          <MdOutlineCloseFullscreen size={18}/>
                                          :
                                          <CiMenuFries size={18}/>
                                    }
                              </button>
                        </div>
                  </nav>
                  {/* click menu */}
                  <div className={` w-full absolute md:hidden bg-slate-900 transition-all duration-300 top-14 ${clickMenu ? "translate-x-0" : "-translate-x-full"}`}>
                        <div className=" flex flex-col justify-center items-center space-y-5 border-b-2 py-14">
                              {menuList.map((item, index) => (
                                    <Link key={index} to={item.path} className=" text-white hover:text-yellow-500 transition-colors duration-300">
                                          {item.name}
                                    </Link>
                              ))}
                        </div>
                  </div>
            </section>
      )
}
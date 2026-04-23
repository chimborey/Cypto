import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { SiVercel } from "react-icons/si";
import Scorpion from '../assets/Scorpion.jpg'
import F1 from '../assets/app-store.svg'
import F2 from '../assets/google-store.svg'
export default function Footer() {
      return (
            <section className=" w-full overflow-hidden py-14 border-t border-gray-300">
                  <main className=" mt-12 container">
                        <div className=" grid grid-cols-1 md:grid-cols-4 gap-6 mb-7">
                              {/* logo */}
                              <div className=" flex flex-col text-center md:text-start space-y-3" data-aos='zoom-in' data-aos-delay='300'>
                                    <Link to={'/'} className=" flex items-center gap-1">
                                          <img src={Scorpion} alt="Scorpion" className="w-12 h-12 rounded-full" />
                                          <h3 className=" text-2xl font-bold text-white capitalize">cyp<span className=" text-yellow-500">to</span></h3>
                                    </Link>
                                    <p className=" text-sm text-gray-400">Take your crypto venture to the next level with Crypgo Framer, the perfect template for startups and blockchain solutions.</p>
                                    <div className=" flex justify-center md:justify-start space-x-4">
                                          <Link to={'https://www.facebook.com/chim.borey.637181'} className=" text-gray-400 hover:text-yellow-500">
                                                <FaFacebook />
                                          </Link>
                                          <Link to={'https://github.com/chimborey'} className=" text-gray-400 hover:text-yellow-500">
                                                <FaGithub />
                                          </Link>
                                          <Link to={'https://vercel.com/chimboreys-projects'} className=" text-gray-400 hover:text-yellow-500">
                                                <SiVercel />
                                          </Link>
                                    </div>
                              </div>
                              {/* Links */}
                              <div data-aos='zoom-in' data-aos-delay='600'>
                                    <div className=" flex flex-col text-center md:text-start md:translate-x-12 space-y-3">
                                          <h3 className=" text-gray-300 text-xl font-bold capitalize">Links</h3>
                                          <div className=" flex flex-col space-y-1">
                                                <Link to={'/why-uicrypto'} className=" text-gray-400 hover:text-yellow-500">Why UICrypto</Link>
                                                <Link to={'/benefits'} className=" text-gray-400 hover:text-yellow-500">Benefits</Link>
                                                <Link to={'/services'} className=" text-gray-400 hover:text-yellow-500">Services</Link>
                                                <Link to={'/features'} className=" text-gray-400 hover:text-yellow-500">Features</Link>
                                                <Link to={'/faqs'} className=" text-gray-400 hover:text-yellow-500">FAQs</Link>
                                          </div>
                                    </div>
                              </div>
                              {/* other Links */}
                              <div className=" flex flex-col text-center md:text-start space-y-3" data-aos='zoom-in' data-aos-delay='900'>
                                    <h3 className=" text-gray-300 text-xl font-bold capitalize">other Links</h3>
                                    <div className=" flex flex-col space-y-1">
                                          <h5 className=" text-gray-400 hover:text-yellow-500">Terms</h5>
                                          <h5 className=" text-gray-400 hover:text-yellow-500">Disclosures</h5>
                                          <h5 className=" text-gray-400 hover:text-yellow-500">Latest News</h5>
                                    </div>
                              </div>
                              {/* Download app */}
                              <div className=" flex flex-col text-center md:text-start space-y-3" data-aos='zoom-in' data-aos-delay='1200'>
                                    <h3 className=" text-gray-300 text-xl font-bold capitalize">Download App</h3>
                                    <div className=" flex flex-col space-y-1 text-center md:text-start mx-auto md:mx-0">
                                          <img src={F1} alt="App Store" className=" w-32 h-auto" />
                                          <img src={F2} alt="Google Play" className=" w-32 h-auto" />
                                    </div>
                              </div>
                        </div>
                        <hr data-aos='zoom-in' data-aos-delay='1200' />
                        <h5 data-aos='zoom-in' data-aos-delay='1200' className=" text-gray-500 text-xs mt-7 text-center">2026. All Rights Reserved By <span className=" text-yellow-500">Crypto</span></h5>
                  </main>
            </section>
      )
}
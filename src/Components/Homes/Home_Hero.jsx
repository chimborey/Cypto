import HH1 from '../../assets/Hero1.png'
import { FaArrowRightLong } from "react-icons/fa6";

export default function Home_Hero() {
      return (
            <section className=" grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* LEFT SIDE */}
                  <div className=' flex flex-col space-y-5 justify-center'>
                        <div data-aos='fade-right' data-aos-delay='300'>
                              <span className=' py-1 px-4 border-white border rounded-full text-orange-700 bg-yellow-200 text-xs'>Unlock the Power of Digital Assets</span>
                        </div>
                        <h3 data-aos='fade-right' data-aos-delay='600' className=' text-4xl text-white font-bold capitalize'>Smart & Trusted <br /> Crypto Trading <br /> Platform</h3>
                        <p data-aos='fade-right' data-aos-delay='900' className=' text-white text-sm'>Discover a smarter way to trade cryptocurrencies with our secure and efficient platform. Access real-time market data,  powerful tools. Designed for both beginners and pros, fast, and reliable.</p>
                        <div data-aos='fade-right' data-aos-delay='1200'>
                              <button className=' capitalize bg-orange-500 flex items-center gap-1 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-full'>
                                    <h3>explore more</h3>
                                    <FaArrowRightLong className=' inline-block ml-2' />
                              </button>
                        </div>
                  </div>
                  {/* RIGHT SIDE */}
                  <div data-aos='fade-left' data-aos-delay='600' >
                        <img src={HH1} alt="Hero Image" className=' object-cover h-96 w-full cursor-pointer' />
                  </div>
            </section>
      )
}
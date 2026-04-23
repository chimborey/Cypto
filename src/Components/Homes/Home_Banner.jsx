

import HSBg from '../../assets/banner-bg.svg'
import { FaArrowRightLong } from "react-icons/fa6";

export default function Home_Banner() {
      return (
            <section className=' w-full overflow-hidden mt-7 py-5 px-5 bg-slate-800 relative rounded-lg'>
                  <div className=' flex items-center justify-between'>
                        <img src={HSBg} alt="" className=' absolute top-0 right-3 w-[60%] h-32' />
                        <div className=' flex flex-col space-y-3 z-40' data-aos='zoom-in' data-aos-delay='600'>
                              <h3 className=' text-white text-xl font-bold caret-inherit'>Crypgo powered by framer platform</h3>
                              <p className=' text-sm text-gray-400'>Our landing page empower framer developers to have free, safer and more trustworthy experiences</p>
                        </div>

                        <div data-aos='zoom-in' data-aos-delay='900'>
                              <button className=' bg-orange-500 capitalize flex items-center gap-1 hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-full'>
                                    <h3>explore more</h3>
                                    <FaArrowRightLong className=' inline-block ml-2' />
                              </button>
                        </div>
                  </div>
            </section>
      )
}
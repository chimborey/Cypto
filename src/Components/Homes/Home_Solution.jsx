

import HSB1 from '../../assets/img-bitcoin.png'
import HS1 from '../../assets/solution-icon-1.svg'
import HS2 from '../../assets/solution-icon-2.svg'
import HS3 from '../../assets/solution-icon-3.svg'
import HS4 from '../../assets/solution-icon-4.svg'
export default function Home_Solution() {
      return (
            <>
                  {/* top */}
                  <div className=" flex flex-col justify-center items-center space-y-3">
                        <h5 data-aos='fade-right' data-aos-delay='300' className="text-md text-white font-bold capitalize"> We deliver <span className="text-orange-400">best solution</span></h5>
                        <h3 data-aos='fade-right' data-aos-delay='600' className=" text-4xl text-white font-bold capitalize">One platform with versatile tools to <br /> give you freedom in buying and selling</h3>
                  </div>
                  {/* center */}

                  <div className=' relative mt-7'>
                        {/* absolute */}
                        <div className=' absolute top-3 left-3 flex items-center gap-3' data-aos='zoom-in' data-aos-delay='300'>
                              <div className=' flex flex-col space-y-2'>
                                    <h3 className=' text-2xl text-white capitalize'>strategy</h3>
                                    <p className=' text-white text-xs capitalize'>Define your crypto <br /> investment goals</p>
                              </div>
                              <img src={HS1} alt="" className=' w-9 h-9 object-contain' />
                        </div>
                        {/* absolute */}
                        <div className=' absolute top-3 right-3 flex items-center gap-3' data-aos='zoom-in' data-aos-delay='300'>
                              <div className=' flex flex-col space-y-2'>
                                    <h3 className=' text-2xl text-white capitalize'>Analysis</h3>
                                    <p className=' text-white text-xs capitalize'>Evaluate market <br /> trends crypto</p>
                              </div>
                              <img src={HS2} alt="" className=' w-9 h-9 object-contain' />
                        </div>
                        {/* relative */}
                        <div data-aos='zoom-in' data-aos-delay='900'>
                              <img src={HSB1} alt="" className='w-full h-96 object-contain cursor-pointer hover:scale-110 duration-300 transition-all' />
                        </div>
                        {/* absolute */}
                        <div className=' absolute left-3 bottom-3 flex items-center gap-3' data-aos='zoom-in' data-aos-delay='600'>
                              <div className=' flex flex-col space-y-2'>
                                    <h3 className=' text-2xl text-white capitalize'>Execution</h3>
                                    <p className=' text-white text-xs capitalize'>Launch trades and<br /> manage investments</p>
                              </div>
                              <img src={HS3} alt="" className=' w-9 h-9 object-contain' />
                        </div>
                        {/* absolute */}
                        <div className=' absolute right-3 bottom-3 flex items-center gap-3' data-aos='zoom-in' data-aos-delay='600'>
                              <div className=' flex flex-col space-y-2'>
                                    <h3 className=' text-2xl text-white capitalize'>Monitoring</h3>
                                    <p className=' text-white text-xs capitalize'> Track performance <br />and ensure support</p>
                              </div>
                              <img src={HS4} alt="" className=' w-9 h-9 object-contain' />
                        </div>
                  </div>
            </>
      )
}
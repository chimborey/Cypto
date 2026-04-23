import HF1 from '../../assets/img-Features.png'
import { IoMdCheckmarkCircleOutline } from "react-icons/io";

export default function Home_Features() {
      const featuresData = [
            {
                  id: 1,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'End-to-end encryption',
            },
            {
                  id: 2,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'Real-time analytics',
            },
            {
                  id: 3,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'Low transaction fees',
            },
            {
                  id: 4,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'High scalability',
            },
            {
                  id: 5,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: '24/7 monitoring',
            },
            {
                  id: 6,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'Optimized for DeFi apps',
            },
            {
                  id: 7,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'User-friendly interface',
            },
            {
                  id: 8,
                  icon: <IoMdCheckmarkCircleOutline />,
                  name: 'Open-source integration',
            },
      ]
      return (
            <section className=" grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* left */}
                  <div data-aos='fade-right' data-aos-delay='600'>
                        <img src={HF1} alt="" className='w-full h-96 rounded-lg cursor-pointer' />
                  </div>
                  {/* right */}
                  <div className=' flex flex-col space-y-3'>
                        <h5 data-aos='fade-left' data-aos-delay='300' className="text-sm text-gray-400 font-bold capitalize">cypto <span className="text-orange-400">Features</span></h5>
                        <h3 data-aos='fade-left' data-aos-delay='600' className=" text-4xl text-white font-bold capitalize">Empower your crypto <br /> business</h3>
                        <p data-aos='fade-left' data-aos-delay='900' className=" text-xs text-gray-400">Access advanced tools and security features to scale your crypto operations seamlessly.</p>
                        <div className=' grid grid-cols-2 gap-3'>
                              {
                                    featuresData.map((fd) => {
                                          const { id, icon, name } = fd
                                          return (
                                                <div data-aos='fade-left' data-aos-delay='1200' key={id} className=' w-full overflow-hidden flex items-center gap-3 py-3 border-b border-gray-400'>
                                                      <button className='w-7 h-7 rounded-lg text-gray-100' >{icon}</button>
                                                      <h3 className="text-gray-400 font-bold capitalize text-sm">{name}</h3>
                                                </div>
                                          )
                                    })
                              }
                        </div>
                  </div>
            </section>
      )
}
import HW1 from '../../assets/work-with-us.png'
import HW_C1 from '../../assets/chooseus-icon-1.svg'
import HW_C2 from '../../assets/chooseus-icon-2.svg'
import HW_C3 from '../../assets/chooseus-icon-3.svg'
export default function Home_WhyChoose() {
      const choose = [
            {
                  id: 1,
                  img: HW_C1,
                  name: 'Secure and fast crypto trading',

            },
            {
                  id: 2,
                  img: HW_C2,
                  name: 'Seamless wallet integration',

            },
            {
                  id: 3,
                  img: HW_C3,
                  name: 'Launch and manage blockchain assets',

            },
      ]
      const counter = [
            {
                  id:1,
                  name: '4M+',
                  desc: 'active users'
            },
            {
                  id:2,
                  name: '24/7',
                  desc: 'users support'
            },
            {
                  id:3,
                  name: '113+',
                  desc: 'countries'
            },
            {
                  id:4,
                  name: '$21B+',
                  desc: 'trade volume'
            }
      ]
      return (
            <>
            {/* top */}
                  <section className=" grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* LEFT SIDE */}
                        <div className=" flex justify-center flex-col space-y-3">
                              <h5 data-aos='fade-right' data-aos-delay='300' className="text-md text-white font-bold capitalize"> Why choose <span className="text-orange-400">Uicrypto</span></h5>
                              <h3 data-aos='fade-right' data-aos-delay='600' className=" text-4xl text-white font-bold capitalize">Unlock powerful features <br /> for modern traders</h3>
                              <div className=' grid grid-cols-2 gap-6'>
                                    {
                                          choose.map((c) => {
                                                const { id, img, name } = c
                                                return (
                                                      <div data-aos='fade-right' data-aos-delay='900' key={id} className='flex items-center gap-3'>
                                                            <img src={img} alt="" className=' w-7 h-7 rounded-full bg-slate-900 px-1 py-1 text-green-500 font-bold' />
                                                            <h3 className=' text-sm text-white capitalize'>{name}</h3>
                                                      </div>
                                                )
                                          })
                                    }
                              </div>
                        </div>
                        {/* RIGHT SIDE */}
                        <div data-aos='fade-left' data-aos-delay='600' >
                              <img src={HW1} alt="Hero Image" className=' object-cover h-96 w-full cursor-pointer' />
                        </div>
                  </section>
                  {/* center */}
                  <div className=' grid grid-cols-1 md:grid-cols-4 gap-6 mt-7' data-aos='fade-up' data-aos-delay='600'>
                        {
                              counter.map((c) => {
                                    const{id, name, desc} = c
                                    return(
                                          <div key={id} className=' w-full overflow-hidden py-3 px-3 space-y-3 flex flex-col justify-center items-center hover:border hover:border-orange-500 bg-slate-800 rounded-lg cursor-pointer duration-300 transition-all'>
                                                <h3 className=' text-4xl font-bold text-orange-400 capitalize'>{name}</h3>
                                                <p className=' text-sm text-white capitalize'>{desc}</p>
                                          </div>
                                    )
                              })
                        }
                  </div>
            </>
      )
}
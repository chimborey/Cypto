import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { cryptoData } from '../../Data/data';

export default function Home_CryptoCoin() {
      return (
            <>
                  {/* top */}
                  <div className=" flex flex-col justify-center items-center space-y-3 mb-7">
                        <h5 data-aos='zoom-in' data-aos-delay='300' className="text-md text-white font-bold capitalize"> featured <span className="text-orange-400">crypto coins</span></h5>
                        <h3 data-aos='zoom-in' data-aos-delay='600' className=" text-xl text-white font-bold capitalize">Top crypto coins updates</h3>
                  </div>
                  <Swiper
                        slidesPerView={6}
                        spaceBetween={20}
                        loop={true}
                        modules={[Autoplay]}
                        autoplay={{ delay: 1500 }}
                        speed={1500}
                        breakpoints={{
                              320: { slidesPerView: 2, spaceBetween: 10 },
                              640: { slidesPerView: 2, spaceBetween: 15 },
                              1024: { slidesPerView: 3, spaceBetween: 20 },
                              1280: { slidesPerView: 4, spaceBetween: 20 },
                        }}
                  >
                        {
                              cryptoData.map((cd) => (
                                    <SwiperSlide key={cd.id}>
                                         <div data-aos='zoom-in' data-aos-delay='900' className=' w-full overflow-hidden cursor-pointer bg-slate-700 rounded-lg flex flex-col space-y-3 px-3 py-1 items-center justify-center hover:border hover:border-orange-500 duration-300 transition-all'>
                                                      <img src={cd.icon} alt={cd.name} className=' w-full h-16 object-contain' />
                                                      <h3 className=' text-white font-bold text-xl capitalize'>{cd.name}</h3>
                                                      <span className=' text-sm text-gray-400'>{cd.pair}</span>
                                                      <h5 className=' text-white font-bold text-md'>{cd.price}</h5>
                                                </div>
                                    </SwiperSlide>
                              ))
                        }
                  </Swiper>
            </>
      )
}
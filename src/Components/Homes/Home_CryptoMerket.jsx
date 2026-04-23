import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { marketData } from '../../Data/data';

export default function Home_CryptoMerket() {
      return (
            <>
                  {/* top */}
                  <div className=" flex flex-col justify-center items-center space-y-3 mb-7">
                        <h5 data-aos='zoom-in' data-aos-delay='300' className="text-md text-white font-bold capitalize"> Trusted Across Major  <span className="text-orange-400">Crypto Markets</span></h5>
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
                              marketData.map((cd) => (
                                    <SwiperSlide key={cd.id}>
                                         <div data-aos='zoom-in' data-aos-delay='600' className=' w-full overflow-hidden cursor-pointer'>
                                                      <img src={cd.img} alt={cd.name} className=' w-full h-8 object-contain' />
                                                </div>
                                    </SwiperSlide>
                              ))
                        }
                  </Swiper>
            </>
      )
}
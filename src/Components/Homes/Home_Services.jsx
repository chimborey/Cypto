
import HS1 from '../../assets/img-services.png'
import HSD1 from '../../assets/services-icon-1.svg'
import HSD2 from '../../assets/services-icon-2.svg'
import HSD3 from '../../assets/services-icon-3.svg'
export default function Home_Services() {
      const servicesData = [
            {
                  id:1,
                  imgUrl : HSD1,
                  name: 'Portfolio management',
            },
            {
                  id:2,
                  imgUrl : HSD2,
                  name: 'Security and compliance',
            },
            {
                  id:3,
                  imgUrl : HSD3,
                  name: '24/7 customer support',
            },
      ]
      return (
            <section className=" grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* left */}
                  <div className=" flex flex-col justify-center space-y-3">
                        <h5 data-aos='fade-right' data-aos-delay='300' className="text-sm text-white font-bold capitalize">cypto <span className="text-orange-400">services</span></h5>
                        <h3 data-aos='fade-right' data-aos-delay='600' className=" text-4xl text-white font-bold capitalize">Expert services to support your crypto journey</h3>
                        <p data-aos='fade-right' data-aos-delay='900' className=" text-xs text-gray-400">We provide a range of services to help you trade, secure, and manage your assets confidently.</p>
                        <div className=' flex flex-col space-y-3'>
                              {
                                    servicesData.map((sd) => {
                                          const{id, name, imgUrl} = sd
                                          return(
                                                <div data-aos='fade-right' data-aos-delay='1200' key={id} className=' w-full overflow-hidden flex items-center gap-3 py-3 border-b border-gray-400'>
                                                      <img src={imgUrl} alt={name} className='w-7 h-7 rounded-lg'/>
                                                      <h3 className="text-gray-400 font-bold capitalize text-sm">{name}</h3>
                                                </div>
                                          )
                                    })
                              }
                        </div>
                  </div>
                  {/* right */}
                  <div data-aos='fade-left' data-aos-delay='600'>
                        <img src={HS1} alt="" className='w-full h-96 rounded-lg cursor-pointer'/>
                  </div>
            </section>
      )
}
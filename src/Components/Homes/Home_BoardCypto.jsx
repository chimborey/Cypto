

import HBBg1 from '../../assets/banner-bg2.png'
import HB1 from '../../assets/peak-icon-1.svg'
import HB2 from '../../assets/peak-icon-2.svg'
import HB3 from '../../assets/peak-icon-3.svg'
export default function Home_BoardCypto() {
      const boardcyptoData = [
            {
                  id: 1,
                  imgUrl: HB1,
                  name: '24/7 Support',
                  desc: 'Need help? Get your requests solved quickly via support team.'
            },
            {
                  id: 2,
                  imgUrl: HB2,
                  name: 'Community',
                  desc: 'Join the conversations on our worldwide OKEx communities'
            },
            {
                  id: 3,
                  imgUrl: HB3,
                  name: 'Academy',
                  desc: 'Learn blockchain and crypto for free.'
            }
      ]
      return (
            <>
                  {/* top */}
                  <div className=" flex flex-col space-y-3 justify-center items-center">
                        <h5 data-aos='zoom-in' data-aos-delay='300' className="text-sm text-gray-400 font-bold capitalize">Here for You , <span className="text-orange-400">always</span></h5>
                        <h3 data-aos='zoom-in' data-aos-delay='600' className=" text-4xl text-white font-bold capitalize">Start your crypto journey with Cryogo today!</h3>
                  </div>
                  {/* center */}
                  <div data-aos='zoom-in' data-aos-delay='900' className=' relative border rounded-lg border-gray-400 w-full overflow-hidden h-72 bg-center bg-cover bg-no-repeat mt-7' style={{ backgroundImage: `url(${HBBg1})` }}>
                        <div className=' flex items-center gap-3 justify-between'>
                              {
                                    boardcyptoData.map((bd) => {
                                          const { id, imgUrl, name, desc } = bd
                                          return (
                                                <div  key={id} className=' translate-y-12 p-4'>
                                                      <div data-aos='zoom-in' data-aos-delay='1200' className=' flex flex-col items-center text-center'>
                                                            <img src={imgUrl} alt={name} className=' w-16 h-16 mb-2' />
                                                            <h4 className=' text-lg font-bold text-white'>{name}</h4>
                                                            <p className=' text-gray-400 text-xs'>{desc}</p>
                                                      </div>
                                                </div>
                                          )
                                    })
                              }
                        </div>
                  </div>
            </>
      )
}
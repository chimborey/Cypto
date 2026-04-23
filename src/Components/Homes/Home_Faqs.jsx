import { useState } from "react"
import { GoPlus } from "react-icons/go";
import { AiOutlineMinus } from "react-icons/ai";


export default function Home_Faqs() {
      const faqData = [
            {
                  question: 'How do I start trading on uicrypto?',
                  answer: 'Getting started with uicrypto is simple and user-friendly. First, sign up for an account using your email address or phone number. Next, complete the KYC (Know Your Customer) verification process to ensure compliance with regulations. Once verified, you can deposit funds securely and start trading cryptocurrencies immediately with our intuitive interface and step-by-step guides.',
            },
            {
                  question: 'What security measures does uicrypto use?',
                  answer: 'At uicrypto, your security is our top priority. We implement industry-leading security protocols including multi-layer encryption to protect your sensitive data, two-factor authentication (2FA) to add an extra layer of login security, and cold storage solutions to keep the majority of funds offline and safe from potential hacks. Our system is regularly audited to maintain the highest standards of protection.',
            },
            {
                  question: 'Can I access uicrypto on mobile?',
                  answer: 'Yes! uicrypto offers fully-featured mobile applications for both iOS and Android devices. Whether you are at home or on the move, you can easily monitor your portfolio, make trades, deposit funds, and manage your account from anywhere. The mobile app provides a seamless experience with real-time price tracking, alerts, and access to essential tools tailored for crypto traders.',
            },
            {
                  question: 'How fast are deposits and withdrawals on uicrypto?',
                  answer: 'uicrypto ensures that deposits and withdrawals are processed quickly and efficiently. Most cryptocurrency transactions are completed within minutes, depending on the network speed and coin type. Our platform supports a variety of payment methods and uses advanced algorithms to verify transactions securely while minimizing delays, so you always have fast and reliable access to your funds.',
            },
            {
                  question: 'Does uicrypto support staking and yield farming?',
                  answer: 'Absolutely! uicrypto offers multiple opportunities for users to grow their investments. Our staking pools allow you to lock in your assets and earn passive income through network rewards. Additionally, yield farming options provide users with advanced strategies to maximize returns by participating in liquidity pools and decentralized finance (DeFi) protocols—all through an easy-to-use interface designed for both beginners and experienced traders.',
            },
            {
                  question: 'Where can I find tutorials and support on uicrypto?',
                  answer: 'We understand that navigating the world of cryptocurrencies can be challenging, which is why uicrypto provides extensive resources to help you succeed. Our Help Center includes comprehensive guides, FAQs, and video tutorials covering everything from account setup to advanced trading strategies. For personalized assistance, our 24/7 live chat support team is always available to answer your questions and guide you through any issues you encounter.',
            },
      ]
      const [openIndex, setOpenIndex] = useState(false)
      const toggleIndex = (index) => {
            setOpenIndex(openIndex === index ? null : index)
      }
      return (
            <>
                  {/* center */}
                  <div className=" flex flex-col space-y-3 justify-center items-center">
                        <h5 data-aos='zoom-in' data-aos-delay='300' className="text-sm text-gray-400 font-bold capitalize">Frequently <span className="text-orange-400">Asked Questions</span></h5>
                        <h3 data-aos='zoom-in' data-aos-delay='600' className=" text-4xl text-white font-bold capitalize">Find answers and get started with Crypgo</h3>
                        <p data-aos='zoom-in' data-aos-delay='900' className="text-gray-400 text-center text-sm">Everything you need to know to manage your crypto investments confidently.</p>
                  </div>
                  <div className=" mt-7 bg-slate-700 space-y-3" data-aos='zoom-in' data-aos-delay='1200'>
                        {
                              faqData.map((item, index) => (
                                    <div key={item.id} className=" border-b border-gray-400 relative w-full overflow-hidden  py-3 px-3">
                                          <button className=" text-orange-500 capitalize text-sm" onClick={() => toggleIndex(index)}>
                                                {item.question}
                                                <span className=" absolute top-3 right-3 text-orange-500">
                                                      {
                                                            openIndex === index ?
                                                            <AiOutlineMinus size={18}/>
                                                            :
                                                            <GoPlus size={18}/>
                                                      }
                                                </span>
                                          </button>
                                          {index === openIndex && <p className="text-gray-400 text-sm mt-2">{item.answer}</p>}
                                    </div>
                              ))
                        }
                  </div>
            </>
      )
}

import Home_BoardCypto from "../Components/Homes/Home_BoardCypto";
import Home_CryptoCoin from "../Components/Homes/Home_CryptoCoin";
import Home_CryptoMerket from "../Components/Homes/Home_CryptoMerket";
import Home_Hero from "../Components/Homes/Home_Hero";
import Banner from "./Banner";
import Faqs from "./Faqs";
import Feacture from "./Feacture";
import Services from "./Services";
import Why_Crypto from "./Why_Crypto";



export default function Home() {
      return (
            <>
                  {/* Home_Hero Section */}
                  <section className=" w-full overflow-hidden py-14">
                        <main className=" mt-12 container">
                              <Home_Hero />
                        </main>
                  </section>
                  {/* Home_CryptoCoin Section */}
                  <section className=" w-full overflow-hidden py-14">
                        <main className=" mt-12 container">
                              <Home_CryptoCoin />
                        </main>
                  </section>
                  {/* Home_CryptoMerket Section */}
                  <section className=" w-full overflow-hidden py-14">
                        <main className=" mt-12 container">
                              <Home_CryptoMerket />
                        </main>
                  </section>
                  {/* Why_Crypto Page */}
                  <Why_Crypto />
                  {/* Banner Page */}
                  <Banner />
                  {/* Services Page */}
                  <Services />
                  {/* Features Page */}
                  <Feacture />
                  {/* Home_BoardCypto Section */}
                  <section className=" w-full overflow-hidden py-14">
                        <main className=" mt-12 container">
                              <Home_BoardCypto />
                        </main>
                  </section>
                  {/* Faqs Page */}
                  <Faqs />
            </>
      )
}
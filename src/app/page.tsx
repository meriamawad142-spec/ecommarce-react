import { getAllProducts } from "@/api/services/routemisr.service";

import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import Slider from "./_components/Slider/Slider";
import img1 from "../assets/images/home-slider-1.d79601a8.png";
import HomeCategories from "./_components/HomeCategories/HomeCategories";
import FeaturesSection from "./_components/FeaturesSection/FeaturesSection";
import PromoBanners from "./_components/PromoBanners/PromoBanners";
import Newsletter from "./_components/Newsletter/Newsletter";
import Title from "./_components/Title/Title";

export default async function Home() {
  return (
    <>
      <Slider
        height="h-[400px]"
        slides={[
          {
            image: img1.src,
            overlay: (
              <div className="flex flex-col items-center p-4 justify-center text-white h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                <div className=" container mx-auto px-4 h-full flex flex-col justify-center items-start">
                  <h2 className="text-3xl font-bold mb-4">
                    Fresh Products Delivered <br/> to your Door
                  </h2>
                  <p className="text-lg mb-6 opacity: 0; transform: translateY(20px);">Get 20% off your first order</p>
                  <div className="flex gap-4">
                    <button className="bg-white border-2 border-white/50 text-green-500 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform">
                      Shop Now
                    </button>
                    <button className="bg-transparent border-2 border-white/50 text-white ml-2 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform">
                      View Deals
                    </button>
                  </div>
                </div>
              </div>
            ),
          },
          {
            image: img1.src,
            overlay: (
              <div className="flex flex-col items-center p-4 justify-center text-white h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                <div className=" container mx-auto px-4 h-full flex flex-col justify-center items-start">
                  <h2 className="text-3xl font-bold mb-4">
                    Premium Quality <br/> Guaranteed
                  </h2>
                  <p className="text-lg mb-6">Fresh from farm to your table</p>
                  <div className="flex gap-4">
                    <button className="bg-white border-2 border-white/50 text-blue-500 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform">
                      Shop Now
                    </button>
                    <button className="bg-transparent border-2 border-white/50 text-white ml-2 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform   ">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ),
          },
          {
            image: img1.src,
            overlay: (
             <div className="flex flex-col items-center justify-center p-4 text-white h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                <div className=" container mx-auto px-4 h-full flex flex-col justify-center items-start">
                  <h2 className="text-3xl font-bold mb-4">
                  Fast & Free Delivery
                  </h2>
                  <p className="text-lg mb-6">Same day delivery available</p>
                  <div className="flex gap-4">
                    <button className="bg-white border-2 border-white/50 text-purple-500 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform">
                    Order Now
                    </button>
                    <button className="bg-transparent border-2 border-white/50 text-white ml-2 inline-block px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform         ">
Delivery Info                    </button>
                  </div>
                </div>
              </div>
            ),
          },
        ]}
      />
      <FeaturesSection />
      <div className="container mx-auto px-4 ">

      <HomeCategories />
      <PromoBanners />
        < Title word="Featured" word2="Products"/>
      <FeaturedProducts />

      <Newsletter />
      </div>
    </>
  );
}

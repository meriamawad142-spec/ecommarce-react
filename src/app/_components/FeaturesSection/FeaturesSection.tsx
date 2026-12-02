import { FaTruck, FaShieldAlt, FaHeadset } from "react-icons/fa";
import { MdReplay } from "react-icons/md";

export default function FeaturesSection() {
  const features = [
    {
      title: "Free Shipping",
      subtitle: "On orders over 500 EGP",
      icon: <FaTruck className="text-xl text-[#1D74F5]" />,
      bgColor: "bg-[#FCEEEE]",
    },
    {
      title: "Secure Payment",
      subtitle: "100% secure transactions",
      icon: <FaShieldAlt className="text-xl text-[#00A859]" />,
      bgColor: "bg-[#E6F8EF]",
    },
    {
      title: "Easy Returns",
      subtitle: "14-day return policy",
      icon: <MdReplay className="text-2xl text-[#FF6B00]" />,
      bgColor: "bg-[#F3F4F6]",
    },
    {
      title: "24/7 Support",
      subtitle: "Dedicated support team",
      icon: <FaHeadset className="text-xl text-[#9333EA]" />,
      bgColor: "bg-[#F5F3FF]",
    },
  ];

  return (
    <section className="container bg-[#F8F9FA] py-6">
      <div className="mx-auto grid container grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-xs transition hover:shadow-sm"
          >
            {/* الدائرة اللي ورا الأيقونة */}
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${item.bgColor}`}
            >
              {item.icon}
            </div>

            {/* النص */}
            <div>
              <h3 className="text-sm font-bold text-[#1B2A38]">{item.title}</h3>
              <p className="mt-0.5 text-xs text-gray-500">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
import Link from "next/link";
import { FaFire, FaArrowRight } from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

export default function PromoBanners() {
  const banners = [
    {
      badge: "Deal of the Day",
      badgeIcon: <FaFire className="text-xs text-orange-300" />,
      title: "Fresh Organic Fruits",
      description: "Get up to 40% off on selected organic fruits",
      discount: "40% OFF",
      code: "ORGANIC40",
      ctaText: "Shop Now",
      href: "/shop?category=fruits",
      gradient: "from-[#00A86B] via-[#009966] to-[#008556]",
      textColor: "text-[#008F5A]",
    },
    {
      badge: "New Arrivals",
      badgeIcon: <HiSparkles className="text-xs text-yellow-200" />,
      title: "Exotic Vegetables",
      description: "Discover our latest collection of premium vegetables",
      discount: "25% OFF",
      code: "FRESH25",
      ctaText: "Explore Now",
      href: "/shop?category=vegetables",
      gradient: "from-[#FF8A00] via-[#FF5E3A] to-[#FF2A5F]",
      textColor: "text-[#FF5A36]",
    },
  ];

  return (
    <section className="mx-auto container px-4 py-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {banners.map((banner) => (
          <div
            key={banner.title}
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${banner.gradient} p-6 text-white shadow-sm sm:p-8`}
          >
            {/* دوائر ديكور خفيفة في الزوايا */}
            <span className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/15" />
            <span className="pointer-events-none absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/10" />

            {/* Badge */}
            <div className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-xs">
              {banner.badgeIcon}
              <span>{banner.badge}</span>
            </div>

            {/* العنوان والوصف */}
            <h3 className="relative z-10 mt-4 text-2xl font-bold tracking-tight sm:text-[26px]">
              {banner.title}
            </h3>
            <p className="relative z-10 mt-1.5 text-sm text-white/90">
              {banner.description}
            </p>

            {/* الخصم وكود الخصم */}
            <div className="relative z-10 mt-4 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-extrabold tracking-tight sm:text-[26px]">
                {banner.discount}
              </span>
              <span className="text-xs text-white/85">
                Use code:{" "}
                <strong className="font-bold tracking-wider text-white">
                  {banner.code}
                </strong>
              </span>
            </div>

            {/* زر الأكشن */}
            <div className="relative z-10 mt-5">
              <Link
                href={banner.href}
                className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold shadow-xs transition hover:scale-[1.02] sm:text-sm ${banner.textColor}`}
              >
                <span>{banner.ctaText}</span>
                <FaArrowRight className="text-xs" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
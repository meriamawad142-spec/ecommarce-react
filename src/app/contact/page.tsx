// app/contact/page.tsx
import Section from "@/app/_components/Section/Section"; // عدّل المسار حسب مكان Section عندك

import Link from "next/link";
import {
  FaHeadset,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaQuestion,
} from "react-icons/fa";
import ContactForm from "../_components/ContactForm/ContactForm";

const infoCards = [
  {
    icon: <FaPhoneAlt />,
    title: "Phone",
    lines: ["Mon-Fri from 8am to 6pm"],
    link: { label: "+1 (800) 123-4567", href: "tel:+18001234567" },
  },
  {
    icon: <FaEnvelope />,
    title: "Email",
    lines: ["We'll respond within 24 hours"],
    link: { label: "support@freshcart.com", href: "mailto:support@freshcart.com" },
  },
  {
    icon: <FaMapMarkerAlt />,
    title: "Office",
    lines: ["123 Commerce Street", "New York, NY 10001", "United States"],
  },
  {
    icon: <FaClock />,
    title: "Business Hours",
    lines: [
      "Monday - Friday: 8am - 6pm",
      "Saturday: 9am - 4pm",
      "Sunday: Closed",
    ],
  },
];

const socials = [
  { icon: <FaFacebookF />, label: "Facebook", href: "#" },
  { icon: <FaTwitter />, label: "Twitter", href: "#" },
  { icon: <FaInstagram />, label: "Instagram", href: "#" },
  { icon: <FaLinkedinIn />, label: "LinkedIn", href: "#" },
];

export default function ContactPage() {
  return (
    <main className="bg-gray-50/50">
      <Section
        title="Contact Us"
        description="We'd love to hear from you. Get in touch with our team."
        icon={<FaHeadset />}
      />

      <div className="container mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* ===== Left: info ===== */}
          <div className="space-y-5">
            {infoCards.map((card) => (
              <div
                key={card.title}
                className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  {card.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {card.title}
                  </h3>
                  {card.lines.map((line) => (
                    <p key={line} className="text-gray-500">
                      {line}
                    </p>
                  ))}
                  {card.link && (
                    <a
                      href={card.link.href}
                      className="mt-1 inline-block text-lg text-green-600 hover:underline"
                    >
                      {card.link.label}
                    </a>
                  )}
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">Follow Us</h3>
              <div className="mt-5 flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-green-600 hover:text-white"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ===== Right: form + help ===== */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
              <div className="mb-8 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <FaHeadset />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900">
                    Send us a Message
                  </h2>
                  <p className="text-gray-500">
                    Fill out the form and we&apos;ll get back to you
                  </p>
                </div>
              </div>

              <ContactForm />
            </div>

            <div className="flex gap-4 rounded-2xl border border-green-100 bg-green-50/60 p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-green-600 shadow-sm">
                <FaQuestion />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Looking for quick answers?
                </h3>
                <p className="mt-1 text-gray-600">
                  Check out our Help Center for frequently asked questions about
                  orders, shipping, returns, and more.
                </p>
                <Link
                  href="/help"
                  className="mt-3 inline-block text-green-600 hover:underline"
                >
                  Visit Help Center →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
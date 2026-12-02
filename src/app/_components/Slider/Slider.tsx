
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import type { ReactNode } from "react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Slide = {
  image: string;
  overlay: ReactNode;
};

type SliderProps = {
  spaceBetween?: number;
  slidesPerView?: number;
  slides: Slide[];
  height: string;
   fit?: string;
};

export default function Slider({
  spaceBetween = 0,
  slidesPerView = 1,
  slides,
  height,
   fit = "object-cover",
}: SliderProps) {
  return (
    <Swiper
      modules={[Navigation, Pagination]}
      navigation
      pagination={{
        clickable: true,
      }}
      className="w-full my-4"
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className={`relative ${height} w-full`}>
            <img
              src={slide.image}
              className="h-full object-cover w-full"
              alt={`Slide ${index + 1}`}
            />

            <div className="absolute  inset-0">
              {slide.overlay}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}


"use client";

import ItemCard from "@/components/item-card/ItemCard";
import LinkWrapper from "@/components/link-wrapper/LinkWrapper";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "./styles.css";
import "./swiperCustom.css";

const MySwiperSlider = ({ data = [] }) => {

  const sliderData = data.slice(0, 10);
  if (!sliderData.length) return null;

  return (
    <Swiper
      dir="rtl"
      slidesPerView={5}
      spaceBetween={15}
      modules={[Navigation, Autoplay]}
      className="mySwiper sample-slider"
      breakpoints={{
        320: { slidesPerView: 1 },
        375: { slidesPerView: 1 },
        425: { slidesPerView: 1 },
        768: { slidesPerView: 3 },
        1024: { slidesPerView: 5 },
        1200: { slidesPerView: 5 },
        1440: { slidesPerView: 5 },
      }}
      // autoplay={{
      //   delay: 3000,
      //   disableOnInteraction: false,
      // }}
      navigation
    >
      {sliderData.map((d, index) => (
        <SwiperSlide key={d.id}>
          <LinkWrapper href={`/store/${d.id}`}>
            <ItemCard
              {...d}
              height="100%"
              priority={index < 5}
            />
          </LinkWrapper>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default MySwiperSlider;

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "./Slider.css";

const imageModules = import.meta.glob(
  "../assets/pictures/*.{jpg,jpeg,png,gif,webp}",
  { eager: true },
);

const photos = Object.values(imageModules).map((module) => module.default);

export default function Slider() {
  return (
    <Swiper
      modules={[Autoplay]}
      slidesPerView={3}
      spaceBetween={1}
      loop
      speed={1500}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
    >
      {photos.map((photo, index) => (
        <SwiperSlide key={index}>
          <img
            src={photo}
            alt={`Slide ${index + 1}`}
            className="slider-image"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

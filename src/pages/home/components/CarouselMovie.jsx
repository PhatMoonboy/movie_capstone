import { Carousel } from "antd";
import poster from "../../../assets/dia-dao.jpg";
import poster1 from "../../../assets/mua-do.jpg";
import poster2 from "../../../assets/poster-film-5.jpg";

const CarouselMovie = () => {
  const imgData = [poster, poster1, poster2];

  return (
    <section aria-label="Featured posters" className="bg-black">
      <Carousel
        autoplay
        dots
        effect="fade"
        autoplaySpeed={4000}
        className="max-h-[560px]"
      >
        {imgData.map((src, index) => (
          <div key={index} className="relative">
            <div className="w-full h-[320px] sm:h-[420px] md:h-[520px] lg:h-[560px] bg-black flex justify-center items-center">
              <img
                src={src}
                alt={`poster-${index + 1}`}
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
          </div>
        ))}
      </Carousel>
    </section>
  );
};

export default CarouselMovie;

import CarouselMovie from "./components/CarouselMovie";
import ListMovie from "./components/ListMovie";
import Section from "../../HOC/section";
import Footer from "../../components/Footer";
import HeThongRap from "./components/HeThongRap";

const HomePage = () => {
  return (
    <div className="bg-white">
      <CarouselMovie />
      <div className="mx-auto max-w-7xl">
        <Section titleSection={"Now Showing"}>
          <ListMovie />
        </Section>
      </div>
      <HeThongRap />
      <Footer />
    </div>
  );
};

export default HomePage;

import CarouselMovie from "./components/CarouselMovie";
import ListMovie from "./components/ListMovie";
import Footer from "../../components/Footer";
import HeThongRap from "./components/HeThongRap";

const HomePage = () => {
  return (
    <div className="bg-white">
      <CarouselMovie />
      <div className="mx-auto max-w-7xl">
        <ListMovie />
      </div>
      <HeThongRap />
      <Footer />
    </div>
  );
};

export default HomePage;

import Hero from "../../components/public/sections/Hero";
import About from "../../components/public/sections/About";
import Spectrum from "@/components/public/sections/Spectrum";
import FaqCta from "@/components/public/sections/FaqCta";

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Spectrum />
      <FaqCta/>
    </>
  );
};

export default Home;
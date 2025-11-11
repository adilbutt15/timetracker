import React from "react";

const Hero = () => {
  const scrollToProducts = () => {
    const element = document.getElementById("best-selling");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/watch.mp4"
        autoPlay
        loop
        muted
        playsInline
      ></video>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 text-white mt-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-xl">
          Timeless
          <span className="text-amber-400 block">Elegance</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 leading-relaxed max-w-2xl drop-shadow-lg">
          Discover our exclusive collection of luxury timepieces. Crafted with
          precision, designed for excellence.
        </p>

        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <button
            onClick={scrollToProducts}
            className="bg-amber-400 text-black px-8 py-4 rounded-lg font-semibold hover:bg-amber-500 transition-transform duration-300 hover:scale-105 shadow-xl border-2 border-amber-400 cursor-pointer"
          >
            Shop Collection
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-all duration-300 shadow-xl cursor-pointer"
          >
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;




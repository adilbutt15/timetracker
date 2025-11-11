import React, { useEffect, useState } from "react";

const About = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins}m ${remainingSecs}s`;
  };

  return (
    <section
      id="about"
      className="min-h-screen bg-white text-gray-900 flex items-center px-6 md:px-16 py-24"
    >
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 tracking-wide">
          About <span className="text-amber-500">Us</span>
        </h2>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-6">
          We are driven by a passion for timeless craftsmanship. Our watches
          combine modern innovation with classic elegance — designed to empower
          your journey and elevate every moment you live.
        </p>

        <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-12">
          From hand-crafted detailing to premium materials, every piece we offer
          is a symbol of prestige, performance, and perfection. Your time
          deserves only the finest.
        </p>

        {/* Time tracker */}
        <div className="inline-block bg-gray-100 border border-amber-500 shadow-lg rounded-2xl px-6 py-4">
          <p className="font-semibold text-gray-800">
            ⏱ You’ve been discovering our page for:{" "}
            <span className="text-amber-500">{formatTime(seconds)}</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;


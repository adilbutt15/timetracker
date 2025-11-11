// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BestSelling from "./components/BestSelling";
import Cart from "./components/Cart";
import { AppProvider } from "./context/AppContext";
import About from "./components/About";

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <Hero />
        <BestSelling />
        <About />
        <Cart />

        {/* Footer */}
        <footer className="bg-gray-50 text-gray-800 py-12 border-t border-gray-200">
          <div className="container mx-auto px-4 text-center">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-800">
                TimeTrackers Hub
              </span>
            </div>
            <p className="text-gray-600 mb-4">
              Luxury Timepieces Crafted for Excellence
            </p>
            <p className="text-gray-500 text-sm">
              © 2024 TimeTrackers Hub. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </AppProvider>
  );
}

export default App;
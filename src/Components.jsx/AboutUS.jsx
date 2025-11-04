import React from "react";

function AboutUS() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-900 text-white">
      {/* Top Section */}
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <img
          src="a3.svg"
          alt="About Illustration"
          className="w-64 sm:w-80 mb-10"
        />

        <div className="flex flex-wrap justify-center gap-6 text-sm sm:text-lg font-semibold text-amber-200">
          <span className="hover:text-yellow-400 cursor-pointer">Who We Are</span>
          <span className="hover:text-yellow-400 cursor-pointer">Travel With Us</span>
          <span className="hover:text-yellow-400 cursor-pointer">Partner With Us</span>
          <span className="hover:text-yellow-400 cursor-pointer">Investor</span>
          <span className="hover:text-yellow-400 cursor-pointer">Legal</span>
          <span className="hover:text-yellow-400 cursor-pointer">Media</span>
          <span className="hover:text-yellow-400 cursor-pointer">Careers</span>
        </div>
      </div>

      {/* Middle Section */}
      <div className="bg-white text-blue-950 rounded-t-3xl shadow-2xl py-16 px-6 sm:px-12 md:px-24 lg:px-40 text-center">
        <div className="flex flex-col items-center space-y-8">
          <img src="logo2.svg" alt="Company Logo" className="w-24 sm:w-32" />
          <img src="riv.svg" alt="River Icon" className="w-40 sm:w-52" />
          <img src="/ppic.svg" alt="People Illustration" className="w-60 sm:w-72 mt-6" />

          <p className="text-2xl sm:text-3xl font-semibold text-blue-800 mt-4">
            <i className="fa-solid fa-arrow-right text-amber-600 mr-2"></i>Travel With Us
          </p>

          <h1 className="text-lg sm:text-xl md:text-2xl leading-relaxed max-w-3xl text-gray-700">
            No matter who you are or where you are going, our travel brands help
            every type of traveler not only find the trip that's right for them,
            but get the best value every time.
          </h1>
        </div>

        {/* Partner Logos */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
          <img src="logo.svg" alt="Partner Logo" className="w-20 sm:w-24 opacity-90 hover:opacity-100 transition" />
        </div>
      </div>

      {/* Decorative Background Elements (optional aesthetic layer) */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-amber-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}

export default AboutUS;

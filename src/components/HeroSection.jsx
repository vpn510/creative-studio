import React from 'react';

const HeroSection = () => {
   return (
      <section
         id="home"
         className="relative h-screen bg-white dark:bg-black text-gray-900 dark:text-white"
      // style={{ height: 'calc(100vh - 64px)' }}
      >
         {/* Background PNG Image */}
         <div className="absolute inset-0">
            <img
               src="https://www.pngmart.com/files/13/Aesthetic-Anime-Boy-PNG-Picture.png"
               alt="Hero Background"
               className="w-full h-full object-contain object-center md:object-cover opacity-30"
            />
         </div>

         {/* Overlay Content */}
         <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 h-full">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-red-600 dark:text-white">
               Crafting Creativity, Frame by Frame
            </h1>
            <p className="text-lg md:text-xl max-w-2xl text-red-500 dark:text-white">
               From wedding shots to viral shorts, we design, edit, and deliver magic.
            </p>
         </div>
      </section>
   );
};

export default HeroSection;

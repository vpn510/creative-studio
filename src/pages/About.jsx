import React from 'react';

const AboutSection = () => {
   return (
      <section
         id="about"
         className="bg-white dark:bg-black text-gray-800 dark:text-white py-16 px-6"
      >
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center h-full px-6 gap-10">
            {/* PNG Image */}
            <div className="md:w-1/2 flex justify-center">
               <img
                  src="https://png.pngtree.com/png-vector/20250524/ourmid/pngtree-little-superhero-boy-in-red-cape-smiling-proudly-standing-confidently-as-png-image_16347470.png" // Replace with your PNG path
                  alt="Creative Team"
                  className="w-72 md:w-96 object-contain"
               />
            </div>
            {/* Text Content */}
            <div className="md:w-1/2 text-center md:text-left">
               <h2 className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400 mb-4">
                  About CreativeStudio
               </h2>
               <p className="text-lg mb-4">
                  We’re not just editors—we’re storytellers. Whether it’s a wedding, a viral short, or a stunning website, we bring your vision to life with creativity and precision.
               </p>
               <p className="text-md text-gray-600 dark:text-gray-300">
                  Based in Dadri, UP, our team blends passion with professionalism to deliver unforgettable digital experiences. Let’s create something amazing together.
               </p>
            </div>

         </div>
      </section>
   );
};

export default AboutSection;

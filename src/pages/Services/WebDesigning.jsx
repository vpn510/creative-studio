import React, { useState } from 'react';

const WebDesigning = () => {
   const [showModal, setShowModal] = useState(false);

   return (
      <section className="h-screen justify-center items-center flex bg-white dark:bg-black text-gray-800 dark:text-white py-16 px-6 min-h-screen">
         <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400 mb-6">
               💻 Web Designing
            </h2>
            <p className="text-lg mb-4">
               Build modern, responsive websites that reflect your brand’s personality and convert visitors into customers.
            </p>
            <ul className="text-left text-md space-y-2 max-w-xl mx-auto mb-6">
               <li>✅ Mobile-first design</li>
               <li>✅ SEO optimization</li>
               <li>✅ Fast loading & clean UI</li>
               <li>✅ CMS or custom builds</li>
            </ul>

            <button
               onClick={() => setShowModal(true)}
               className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded transition"
            >
               ▶️ See Demo
            </button>
         </div>

         {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 px-4">
               <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg max-w-2xl w-full relative">
                  <button
                     onClick={() => setShowModal(false)}
                     className="absolute top-2 right-2 text-red-600 dark:text-red-400 text-2xl font-bold"
                  >
                     ✖
                  </button>
                  <div className="aspect-video">
                     <iframe
                        src="https://www.youtube.com/embed/your-web-demo"
                        title="Web Design Demo"
                        allowFullScreen
                        className="w-full h-full"
                     ></iframe>
                  </div>
               </div>
            </div>
         )}
      </section>
   );
};

export default WebDesigning;

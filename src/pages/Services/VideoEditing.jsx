import React, { useState } from 'react';

const VideoEditing = () => {
   const [showModal, setShowModal] = useState(false);

   return (
      <section className="bg-white h-screen justify-center items-center flex dark:bg-black text-gray-800 dark:text-white py-16 px-6 min-h-screen">
         <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400 mb-6">
               🎬 Video Editing
            </h2>
            <p className="text-lg mb-4">
               We transform raw footage into cinematic stories. Fast turnaround, professional transitions, and audio sync that hits just right.
            </p>
            <ul className="text-left text-md space-y-2 max-w-xl mx-auto mb-6">
               <li>✅ Color grading & correction</li>
               <li>✅ Smooth transitions & effects</li>
               <li>✅ Audio mixing & voiceovers</li>
               <li>✅ Social media format exports</li>
            </ul>

            {/* See Demo Button */}
            <button
               onClick={() => setShowModal(true)}
               className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded transition"
            >
               ▶️ See Demo
            </button>
         </div>

         {/* Modal Popup */}
         {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 px-4">
               <div className="bg-white dark:bg-gray-900 rounded-lg overflow-hidden shadow-lg max-w-2xl w-full relative">
                  {/* Close Button */}
                  <button
                     onClick={() => setShowModal(false)}
                     className="absolute top-2 right-2 text-red-600 dark:text-red-400 text-2xl font-bold"
                  >
                     ✖
                  </button>

                  {/* Video Embed */}
                  <div className="aspect-video">
                     <iframe
                        src="https://www.youtube.com/embed/your-video-id" // Replace with your actual video URL
                        title="Demo Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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

export default VideoEditing;

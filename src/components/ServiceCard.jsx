import React from 'react';
import { Link } from 'react-router-dom';

const services = [
   {
      title: '📸 Wedding Photography',
      description: 'Capture timeless moments with cinematic style.',
      path: '/services/wedding-photography',
      image: 'https://d1csarkz8obe9u.cloudfront.net/posterpreviews/wedding-invitation-card-background-red-frame-design-template-57cacaab9784f474feac2a9829a93743_screen.jpg?ts=1694667705',
   },
   {
      title: '🎬 Video Editing',
      description: 'Transform raw footage into cinematic stories.',
      path: '/services/video-editing',
      image: 'https://media.istockphoto.com/id/1331473658/vector/modern-e-sport-gaming-banner-circle-red-with-dark-background.jpg?s=612x612&w=0&k=20&c=OnghhkF2yW_1YZVUt2UQVANlGvOBAuOy2N8oKRete9I=',
   },
   {
      title: '🖼️ Photo Retouching',
      description: 'Enhance every pixel with precision.',
      path: '/services/photo-retouching',
      image: 'https://images.unsplash.com/photo-1612831455543-3e4f6b6d3f3f?auto=format&fit=crop&w=1600&q=80',
   },
   {
      title: '💻 Web Designing',
      description: 'Modern, responsive websites for your brand.',
      path: '/services/web-designing',
      image: 'https://images.unsplash.com/photo-1559027615-3e4f6b6d3f3f?auto=format&fit=crop&w=1600&q=80',
   },
   {
      title: '📱 Shorts Creation',
      description: 'Viral-ready content for social media.',
      path: '/services/shorts-creation',
      image: 'https://images.unsplash.com/photo-1629904853711-3e4f6b6d3f3f?auto=format&fit=crop&w=1600&q=80',
   },
];

const ServicesCard = () => {
   return (
      <section id='services' className="bg-white dark:bg-black py-16 px-6">
         <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-400 mb-10">
               Our Services 🚀
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
               {services.map((service, index) => (
                  <div
                     key={index}
                     className="rounded-lg shadow-md overflow-hidden relative group"
                  // style={{ height: '500px' }}
                  >
                     {/* Background Image */}
                     <div
                        className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-40 transition duration-300"
                        style={{ backgroundImage: `url(${service.image}),`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                     ></div>

                     {/* Overlay Content */}
                     <div className="relative z-10 bg-white dark:bg-gray-800 bg-opacity-90 dark:bg-opacity-90 p-6 flex flex-col justify-between h-full">
                        <div>
                           <h3 className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">
                              {service.title}
                           </h3>
                           <p className="text-gray-700 dark:text-gray-300 text-sm">
                              {service.description}
                           </p>
                        </div>
                        <div className="mt-4">
                           <Link
                              to={service.path}
                              className="inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-4 py-2 rounded transition"
                           >
                              Explore More →
                           </Link>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default ServicesCard;

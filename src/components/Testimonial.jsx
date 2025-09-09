import React from 'react';

const testimonials = [
   {
      name: 'Ravi Sharma',
      role: 'Wedding Client',
      feedback:
         'CreativeStudio ne meri shaadi ke photos ekdum dreamy bana diye. Editing aur delivery dono top-notch thi!',
      image:
         'https://randomuser.me/api/portraits/men/32.jpg',
   },
   {
      name: 'Sneha Kapoor',
      role: 'Content Creator',
      feedback:
         'Shorts creation service ne mere Instagram ko boost kar diya! Highly recommend their creative team.',
      image:
         'https://randomuser.me/api/portraits/women/44.jpg',
   },
   {
      name: 'Amit Verma',
      role: 'Startup Founder',
      feedback:
         'Web designing service ne hamari site ko ekdum premium look diya. Fast, responsive, and stylish!',
      image:
         'https://randomuser.me/api/portraits/men/65.jpg',
   },
];

const TestimonialSection = () => {
   return (
      <section id="testimonials" className="bg-white dark:bg-black py-16 px-6">
         <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-red-600 dark:text-red-500 mb-8">
               What Our Clients Say 💬
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
               {testimonials.map((t, index) => (
                  <div
                     key={index}
                     className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col items-center text-center transition hover:scale-105"
                  >
                     <img
                        src={t.image}
                        alt={t.name}
                        className="w-20 h-20 rounded-full mb-4 border-4 border-red-500 dark:border-red-400"
                     />
                     <h3 className="text-xl font-semibold text-gray-800 dark:text-white">
                        {t.name}
                     </h3>
                     <p className="text-sm text-gray-500 dark:text-gray-300 mb-2">
                        {t.role}
                     </p>
                     <p className="text-gray-700 dark:text-gray-200 text-sm">
                        “{t.feedback}”
                     </p>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
};

export default TestimonialSection;

import React from 'react';

const ContactSection = () => {
   return (
      <section id="contact" className="dark:bg-black text-white py-16 px-6">
         <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
            {/* Contact Info */}
            <div>
               <h2 className="text-3xl md:text-4xl font-bold text-red-500 mb-6">
                  Get in Touch 📞
               </h2>
               <p className="text-lg mb-4">
                  Have a project in mind? Want to book a shoot or get a quote? We’d love to hear from you!
               </p>
               <ul className="space-y-2 text-md">
                  <li>📍 <span className="text-gray-300">Dadri, Uttar Pradesh, India</span></li>
                  <li>📞 <span className="text-gray-300">+91 98765 43210</span></li>
                  <li>✉️ <span className="text-gray-300">support@creativestudio.in</span></li>
                  <li>📷 <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-red-400 hover:underline">Instagram</a></li>
                  <li>▶️ <a href="https://youtube.com" target="_blank" rel="noreferrer" className="text-red-400 hover:underline">YouTube</a></li>
               </ul>
            </div>

            {/* Contact Form */}
            <div className="p-6 rounded-lg shadow-md">
               <form className="space-y-4">
                  <input
                     type="text"
                     placeholder="Your Name"
                     className="w-full px-4 py-2 dark:bg-gray-800 text-black dark:text-white border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <input
                     type="email"
                     placeholder="Your Email"
                     className="w-full px-4 py-2 dark:bg-gray-800  text-black dark:text-white border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                  <textarea
                     rows="4"
                     placeholder="Your Message"
                     className="w-full px-4 py-2 dark:bg-gray-800  text-black dark:text-white border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-500"
                  ></textarea>
                  <button
                     type="submit"
                     className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition"
                  >
                     Send Message 🚀
                  </button>
               </form>
            </div>
         </div>
      </section>
   );
};

export default ContactSection;

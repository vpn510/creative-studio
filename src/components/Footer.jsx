import React from 'react';

const Footer = () => {
   return (
      <footer className="bg-whtie dark:bg-black text-gray-800 dark:text-gray-200 pt-10 pb-6 px-6">
         <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
            {/* Brand Info */}
            <div>
               <h3 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">CreativeStudio</h3>
               <p className="text-sm">
                  Crafting creativity from wedding shots to viral shorts. We design, edit, and deliver magic.
               </p>
            </div>

            {/* Quick Links */}
            <div>
               <h4 className="text-lg font-semibold mb-2">Quick Links</h4>
               <ul className="space-y-1 text-sm">
                  <li><a href="/" className="hover:underline">Home</a></li>
                  <li><a href="/about" className="hover:underline">About</a></li>
                  <li><a href="/services" className="hover:underline">Services</a></li>
                  <li><a href="/contact" className="hover:underline">Contact</a></li>
                  <li><a href="/add" className="hover:underline">Add Content</a></li>
               </ul>
            </div>

            {/* Services */}
            <div>
               <h4 className="text-lg font-semibold mb-2">Our Services</h4>
               <ul className="space-y-1 text-sm">
                  <li>📸 Wedding Photography</li>
                  <li>🎬 Video Editing</li>
                  <li>🖼️ Photo Retouching</li>
                  <li>💻 Web Designing</li>
                  <li>📱 Shorts Creation</li>
               </ul>
            </div>

            {/* Contact & Social */}
            <div>
               <h4 className="text-lg font-semibold mb-2">Get in Touch</h4>
               <p className="text-sm">📍 Dadri, Uttar Pradesh, India</p>
               <p className="text-sm">📞 +91 98765 43210</p>
               <p className="text-sm">✉️ support@creativestudio.in</p>
               <div className="flex space-x-4 mt-2 text-xl">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">📷</a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer">▶️</a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer">📘</a>
               </div>
            </div>
         </div>

         {/* Bottom Line */}
         <div className="mt-10 text-center text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} CreativeStudio. All rights reserved.
         </div>
      </footer>
   );
};

export default Footer;

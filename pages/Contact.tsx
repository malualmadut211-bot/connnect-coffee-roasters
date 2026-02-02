import React from 'react';
import { MapPin, Phone, Clock, Mail, Send } from 'lucide-react';
import { BUSINESS_DETAILS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pt-20 bg-[#FDFBF7]">
      <div className="bg-[#2C1A11] text-[#FDFBF7] py-16 text-center">
        <h1 className="font-serif text-5xl font-bold">Contact Us</h1>
        <p className="mt-4 text-white/70">We'd love to hear from you. Visit us or send a message.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#2C1A11] mb-8">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#D98E2E]/10 p-3 rounded-full text-[#D98E2E]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2C1A11]">Address</h3>
                    <p className="text-[#5D4037]">{BUSINESS_DETAILS.address}</p>
                    <p className="text-[#5D4037]">{BUSINESS_DETAILS.city}</p>
                    <p className="text-sm text-[#D98E2E] mt-1 font-medium">Plus Code: {BUSINESS_DETAILS.plusCode}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#D98E2E]/10 p-3 rounded-full text-[#D98E2E]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2C1A11]">Phone</h3>
                    <a href={`tel:${BUSINESS_DETAILS.phone.replace(/\s/g, '')}`} className="text-[#5D4037] hover:text-[#D98E2E] transition-colors">
                      {BUSINESS_DETAILS.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-[#D98E2E]/10 p-3 rounded-full text-[#D98E2E]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#2C1A11]">Hours</h3>
                    <p className="text-[#5D4037]">{BUSINESS_DETAILS.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-80 w-full rounded-2xl overflow-hidden shadow-lg border border-[#2C1A11]/10">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.6268846747!2d31.599!3d4.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zVHwzTSZKNw!5e0!3m2!1sen!2s!4v1600000000000!5m2!1sen!2s"
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={true} 
                loading="lazy" 
                title="Google Maps"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-[#2C1A11]/5">
            <h3 className="font-serif text-2xl font-bold text-[#2C1A11] mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-[#2C1A11] mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#2C1A11]/10 rounded-lg focus:outline-none focus:border-[#D98E2E]" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-[#2C1A11] mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#2C1A11]/10 rounded-lg focus:outline-none focus:border-[#D98E2E]" placeholder="Your email" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold text-[#2C1A11] mb-2">Subject</label>
                <select className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#2C1A11]/10 rounded-lg focus:outline-none focus:border-[#D98E2E]">
                  <option>General Inquiry</option>
                  <option>Table Reservation</option>
                  <option>Event Booking</option>
                  <option>Feedback</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#2C1A11] mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 bg-[#FDFBF7] border border-[#2C1A11]/10 rounded-lg focus:outline-none focus:border-[#D98E2E]" placeholder="How can we help you?"></textarea>
              </div>

              <button className="w-full bg-[#2C1A11] text-[#FDFBF7] font-bold py-4 rounded-lg hover:bg-[#D98E2E] transition-colors flex items-center justify-center space-x-2">
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
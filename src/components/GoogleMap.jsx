import React from 'react';
import { MapPin } from 'lucide-react';
import { Card } from './ui/card';

const GoogleMap = () => {
  return (
    <section id="location" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Studio Location
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Find us and start your musical journey today
          </p>
        </div>
        
        <Card className="bg-slate-950 border-slate-800 overflow-hidden">
          <div className="aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=1020+Meeks+Cemetery+Rd+Burns+TN+37029&zoom=15"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Felix Munger Music Lessons - 1020 Meeks Cemetery Rd, Burns, TN 37029"
            ></iframe>
          </div>
          
          <div className="p-6 bg-slate-900">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <MapPin className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Felix Munger Music Lessons</h3>
                <p className="text-slate-400 mb-1">
                  1020 Meeks Cemetery Rd
                </p>
                <p className="text-slate-400 mb-3">
                  Burns, TN 37029
                </p>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=1020+Meeks+Cemetery+Rd+Burns+TN+37029"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Get Directions
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default GoogleMap;

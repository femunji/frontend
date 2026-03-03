import React from 'react';
import { Edit, Info } from 'lucide-react';
import { Card } from './ui/card';

const CustomSection = () => {
  return (
    <section id="custom" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <Card className="bg-gradient-to-br from-blue-500/10 to-slate-900 border-blue-500/30 p-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-blue-500/20 rounded-full">
              <Edit className="w-12 h-12 text-blue-400" />
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Custom Section
          </h2>
          
          <p className="text-lg text-slate-300 mb-6 max-w-2xl mx-auto">
            This section is reserved for your custom content. You can add any information you'd like here later - special offers, upcoming events, featured content, or anything else that's important to your music teaching business.
          </p>
          
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm">
            <Info className="w-4 h-4" />
            <span>Content to be added by you</span>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CustomSection;
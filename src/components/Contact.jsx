import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner';

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactChange = (field, value) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Create form data for FormSubmit
      const form = new FormData();
      form.append('name', contactForm.name);
      form.append('email', contactForm.email);
      form.append('subject', contactForm.subject);
      form.append('message', contactForm.message);
      form.append('_subject', `Contact Form: ${contactForm.subject}`);
      form.append('_template', 'box');
      form.append('_captcha', 'false');
      
      const response = await fetch('https://formsubmit.co/felixaz@live.com', {
        method: 'POST',
        body: form
      });
      
      if (response.ok) {
        toast.success('Message sent! We\'ll get back to you soon.');
        setContactForm({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Contact error:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'felixaz@live.com' },
    { icon: Phone, label: 'Phone', value: '770-710-2650' },
    { icon: MapPin, label: 'Location', value: 'Greater Nashville Area' }
  ];

  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Have questions? Want to learn more? We'd love to hear from you.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">Contact Information</h3>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg">
                      <Icon className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">{info.label}</p>
                      <p className="text-lg text-white font-medium">{info.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <Card className="bg-slate-900 border-slate-800 p-6">
              <h4 className="text-lg font-semibold text-white mb-4">Studio Hours</h4>
              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between">
                  <span>Every Day</span>
                  <span className="text-blue-400">9:00 AM - 8:00 PM</span>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Contact Form */}
          <div>
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="p-6">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-slate-300">Name</Label>
                    <Input 
                      id="contact-name"
                      value={contactForm.name}
                      onChange={(e) => handleContactChange('name', e.target.value)}
                      required
                      className="bg-slate-950 border-slate-700 text-white focus:border-blue-500"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="text-slate-300">Email</Label>
                    <Input 
                      id="contact-email"
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => handleContactChange('email', e.target.value)}
                      required
                      className="bg-slate-950 border-slate-700 text-white focus:border-blue-500"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contact-subject" className="text-slate-300">Subject</Label>
                    <Input 
                      id="contact-subject"
                      value={contactForm.subject}
                      onChange={(e) => handleContactChange('subject', e.target.value)}
                      required
                      className="bg-slate-950 border-slate-700 text-white focus:border-blue-500"
                      placeholder="How can we help?"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contact-message" className="text-slate-300">Message</Label>
                    <Textarea 
                      id="contact-message"
                      value={contactForm.message}
                      onChange={(e) => handleContactChange('message', e.target.value)}
                      required
                      className="bg-slate-950 border-slate-700 text-white focus:border-blue-500 min-h-32"
                      placeholder="Your message..."
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all hover:scale-105 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    {!isSubmitting && <Send className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
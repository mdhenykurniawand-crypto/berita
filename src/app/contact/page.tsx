
"use client"

import { Mail, Phone, MapPin, Send, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We've received your inquiry and will get back to you within 24 hours.",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">Get in Touch</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have a story tip, a press inquiry, or just want to share your thoughts on our reporting? We're listening.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 p-6 bg-white rounded-xl border shadow-sm">
              <div className="bg-primary/10 p-3 rounded-lg text-primary h-fit">
                <Mail className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Email Us</h3>
                <p className="text-muted-foreground">General: contact@trenglobal.insight</p>
                <p className="text-muted-foreground">Tips: tips@trenglobal.insight</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-white rounded-xl border shadow-sm">
              <div className="bg-accent/10 p-3 rounded-lg text-accent h-fit">
                <Phone className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Call Us</h3>
                <p className="text-muted-foreground">International: +62 21 555 0123</p>
                <p className="text-muted-foreground">Mon-Fri, 9am - 6pm (GMT+7)</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 bg-white rounded-xl border shadow-sm">
              <div className="bg-purple-100 p-3 rounded-lg text-purple-600 h-fit">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Visit Our HQ</h3>
                <p className="text-muted-foreground">Global Perspective Plaza, Level 42</p>
                <p className="text-muted-foreground">Jl. Jendral Sudirman Kav 1, Jakarta</p>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" /> Follow Global Updates
            </h4>
            <div className="flex gap-4">
              {['Twitter', 'LinkedIn', 'Instagram', 'YouTube'].map(social => (
                <a key={social} href="#" className="text-primary font-medium hover:underline">{social}</a>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-blue-50">
          <h2 className="text-2xl font-headline font-bold mb-8">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold">First Name</label>
                <Input placeholder="John" required className="h-12 border-blue-100" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Last Name</label>
                <Input placeholder="Doe" required className="h-12 border-blue-100" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Email Address</label>
              <Input type="email" placeholder="john@example.com" required className="h-12 border-blue-100" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Subject</label>
              <Input placeholder="How can we help?" required className="h-12 border-blue-100" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Message</label>
              <Textarea placeholder="Type your message here..." className="min-h-[150px] border-blue-100" required />
            </div>
            <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 font-bold h-14 text-lg">
              <Send className="h-5 w-5 mr-2" /> Send Message
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              By submitting this form, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { HelpCircle, MessageCircle, Phone, Mail, ChevronDown, ChevronUp, ExternalLink, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { toast } from '@/hooks/use-toast';

const HelpSupportPage: React.FC = () => {
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');

  const faqs = [
    {
      question: 'How do I subscribe to daily milk delivery?',
      answer: 'Go to the Subscribe section, select your preferred dairy, choose a plan (1-12 months), select your time slot, and complete the payment. Your daily delivery will start from the next day.',
    },
    {
      question: 'How can I pause my subscription?',
      answer: 'Navigate to My Subscriptions, find the active subscription you want to pause, and click the Pause button. You can resume anytime.',
    },
    {
      question: 'What are the payment options available?',
      answer: 'We accept UPI (PhonePe, GPay, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery for one-time orders.',
    },
    {
      question: 'How do I track my order?',
      answer: 'Go to My Orders, find your active order, and click "Track Order" to see real-time delivery status with live map tracking.',
    },
    {
      question: 'Can I change my delivery address?',
      answer: 'Yes, go to Profile > Saved Addresses to add or update your delivery addresses. You can set any address as default.',
    },
    {
      question: 'What if I receive damaged or wrong products?',
      answer: 'Contact our support immediately through this page or call our helpline. We will arrange for replacement or refund within 24 hours.',
    },
  ];

  const handleSubmit = () => {
    if (!subject || !message) {
      toast({ title: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    toast({ title: 'Message sent!', description: 'We will get back to you within 24 hours.' });
    setSubject('');
    setMessage('');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-8">
      <div>
        <h1 className="font-display font-bold text-2xl">Help & Support</h1>
        <p className="text-muted-foreground text-sm">We're here to help you</p>
      </div>

      {/* Quick Contact */}
      <div className="grid grid-cols-2 gap-3">
        <a 
          href="tel:+919876543210"
          className="bg-card rounded-xl border border-border p-4 flex flex-col items-center gap-2 hover:bg-secondary transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Phone className="w-6 h-6 text-primary" />
          </div>
          <span className="font-medium text-sm">Call Us</span>
          <span className="text-xs text-muted-foreground">24/7 Support</span>
        </a>
        <a 
          href="mailto:support@milkdrop.com"
          className="bg-card rounded-xl border border-border p-4 flex flex-col items-center gap-2 hover:bg-secondary transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Mail className="w-6 h-6 text-primary" />
          </div>
          <span className="font-medium text-sm">Email Us</span>
          <span className="text-xs text-muted-foreground">Get response in 24h</span>
        </a>
      </div>

      {/* FAQs */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-lg">Frequently Asked Questions</h2>
        </div>
        <Accordion type="single" collapsible className="bg-card rounded-xl border border-border">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`faq-${index}`} className="border-b border-border last:border-0">
              <AccordionTrigger className="px-4 text-left hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Contact Form */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary" />
          <h2 className="font-semibold text-lg">Send us a message</h2>
        </div>
        <div className="bg-card rounded-xl border border-border p-4 space-y-4">
          <div className="space-y-2">
            <Label>Subject</Label>
            <Input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="What do you need help with?"
            />
          </div>
          <div className="space-y-2">
            <Label>Message</Label>
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your issue in detail..."
              rows={4}
            />
          </div>
          <Button className="w-full" onClick={handleSubmit}>
            Send Message
          </Button>
        </div>
      </div>

      {/* Quick Links */}
      <div className="space-y-3">
        <h2 className="font-semibold text-lg">Quick Links</h2>
        <div className="bg-card rounded-xl border border-border divide-y divide-border">
          {[
            { label: 'Terms & Conditions', icon: FileText },
            { label: 'Privacy Policy', icon: FileText },
            { label: 'Refund Policy', icon: FileText },
          ].map((link) => (
            <button
              key={link.label}
              className="w-full flex items-center justify-between p-4 hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-3">
                <link.icon className="w-5 h-5 text-muted-foreground" />
                <span className="font-medium">{link.label}</span>
              </div>
              <ExternalLink className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HelpSupportPage;

import React, { useState } from 'react';
import { ArrowLeft, Phone, Mail, MessageCircle, ChevronRight, FileText, HelpCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { toast } from '@/hooks/use-toast';

const SUPPORT_PHONE = '7371947117';

const DeliveryHelpPage: React.FC = () => {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const faqs = [
    { q: 'How do I start my delivery route?', a: 'Tap "Start Route" from your dashboard. Make sure your GPS is enabled for accurate navigation.' },
    { q: 'What if customer is not available?', a: 'Wait for 5 minutes and call the customer. If unreachable, mark as "Customer Unavailable" and proceed to next delivery.' },
    { q: 'How do I collect COD payments?', a: 'Collect the exact amount shown on the app. Confirm the payment by entering the amount received.' },
    { q: 'When do I get my earnings?', a: 'Earnings are settled weekly every Monday. You can request early withdrawal from the Earnings section.' },
    { q: 'How to report an issue with an order?', a: 'Go to the order details and tap "Report Issue". Select the issue type and provide details.' },
  ];

  const handleSubmit = () => {
    if (!subject.trim() || !message.trim()) {
      toast({ title: 'Error', description: 'Please fill all fields', variant: 'destructive' });
      return;
    }
    toast({ title: 'Ticket Submitted', description: 'Our team will contact you within 24 hours' });
    setSubject('');
    setMessage('');
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent('Hi, I need help with my delivery partner account.');
    window.open(`https://wa.me/91${SUPPORT_PHONE}?text=${text}`, '_blank');
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">Help & Support</h1>
      </div>

      {/* Quick Contact */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={() => window.open(`tel:+91${SUPPORT_PHONE}`, '_self')}
          className="flex flex-col items-center gap-2 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition-colors"
        >
          <Phone className="w-6 h-6 text-orange-500" />
          <span className="text-xs font-medium">Call Us</span>
        </button>
        <button
          onClick={handleWhatsApp}
          className="flex flex-col items-center gap-2 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors"
        >
          <MessageCircle className="w-6 h-6 text-green-500" />
          <span className="text-xs font-medium">WhatsApp</span>
        </button>
        <button
          onClick={() => window.open(`mailto:support@milkdrop.in`, '_blank')}
          className="flex flex-col items-center gap-2 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
        >
          <Mail className="w-6 h-6 text-blue-500" />
          <span className="text-xs font-medium">Email</span>
        </button>
      </div>

      {/* FAQs */}
      <div>
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-orange-500" />
          Frequently Asked Questions
        </h2>
        <Card>
          <CardContent className="p-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger className="px-4 text-left text-sm">{faq.q}</AccordionTrigger>
                  <AccordionContent className="px-4 text-sm text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>

      {/* Submit Issue */}
      <div>
        <h2 className="font-semibold mb-3 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-orange-500" />
          Report an Issue
        </h2>
        <Card>
          <CardContent className="p-4 space-y-3">
            <Input
              placeholder="Subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
            <Textarea
              placeholder="Describe your issue in detail..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
            />
            <Button onClick={handleSubmit} className="w-full bg-orange-500 hover:bg-orange-600">
              Submit Ticket
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Links */}
      <Card>
        <CardContent className="p-0 divide-y divide-border">
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium">Partner Terms & Conditions</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm font-medium">Privacy Policy</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliveryHelpPage;

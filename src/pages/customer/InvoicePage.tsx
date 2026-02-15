import React, { useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Printer, Share2, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

const InvoicePage: React.FC = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const invoiceRef = useRef<HTMLDivElement>(null);

  // Mock invoice data
  const invoice = {
    invoiceNumber: `INV-${orderId?.replace('ord_', '').toUpperCase() || '12345'}`,
    orderId: orderId || 'ORD_12345',
    date: 'December 11, 2024',
    dueDate: 'Paid',
    
    seller: {
      name: 'Fresh Farm Dairy',
      address: 'Industrial Area, Phase 2, Gurgaon, Haryana - 122002',
      phone: '+91 98765 11111',
      email: 'freshfarm@example.com',
      gstin: '06AABCU9603R1ZM',
    },
    
    customer: {
      name: 'Rahul Sharma',
      address: '123, Green Valley Apartments, Sector 15, Gurgaon, Haryana - 122001',
      phone: '+91 98765 43210',
      email: 'rahul@example.com',
    },
    
    items: [
      { name: 'Full Cream Milk', quantity: 2, unit: '1 Litre', price: 68, total: 136 },
      { name: 'Fresh Curd', quantity: 1, unit: '500g', price: 45, total: 45 },
    ],
    
    subtotal: 181,
    deliveryFee: 0,
    cgst: 4.5,
    sgst: 4.5,
    total: 190,
    
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    transactionId: 'TXN12345678',
  };

  const handleDownload = () => {
    toast({
      title: 'Downloading Invoice',
      description: 'Your invoice PDF is being prepared',
    });
    // In a real app, this would generate and download a PDF
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Invoice ${invoice.invoiceNumber}`,
          text: `Invoice for order ${invoice.orderId}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({ title: 'Link copied to clipboard!' });
    }
  };

  return (
    <div className="animate-fade-in pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 print:hidden">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="font-display font-bold text-lg">Invoice</h1>
            <p className="text-sm text-muted-foreground">{invoice.invoiceNumber}</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 mb-6 print:hidden">
        <Button variant="outline" className="flex-1" onClick={handleDownload}>
          <Download className="w-4 h-4 mr-2" />
          Download PDF
        </Button>
        <Button variant="outline" className="flex-1" onClick={handlePrint}>
          <Printer className="w-4 h-4 mr-2" />
          Print
        </Button>
        <Button variant="outline" size="icon" onClick={handleShare}>
          <Share2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Invoice Content */}
      <div ref={invoiceRef} className="bg-card rounded-xl border border-border overflow-hidden">
        {/* Invoice Header */}
        <div className="bg-primary p-6 text-primary-foreground">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display font-bold text-xl">TAX INVOICE</h2>
                <p className="text-primary-foreground/80 text-sm">{invoice.invoiceNumber}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-primary-foreground/80">Date</p>
              <p className="font-semibold">{invoice.date}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Seller & Customer Info */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">From</p>
              <p className="font-semibold">{invoice.seller.name}</p>
              <p className="text-sm text-muted-foreground mt-1">{invoice.seller.address}</p>
              <p className="text-sm text-muted-foreground">{invoice.seller.phone}</p>
              <p className="text-sm text-muted-foreground mt-1">GSTIN: {invoice.seller.gstin}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">To</p>
              <p className="font-semibold">{invoice.customer.name}</p>
              <p className="text-sm text-muted-foreground mt-1">{invoice.customer.address}</p>
              <p className="text-sm text-muted-foreground">{invoice.customer.phone}</p>
            </div>
          </div>

          {/* Items Table */}
          <div className="border rounded-lg overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left p-3 font-semibold">Item</th>
                  <th className="text-center p-3 font-semibold">Qty</th>
                  <th className="text-right p-3 font-semibold">Price</th>
                  <th className="text-right p-3 font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, idx) => (
                  <tr key={idx} className="border-t border-border">
                    <td className="p-3">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.unit}</p>
                    </td>
                    <td className="text-center p-3">{item.quantity}</td>
                    <td className="text-right p-3">₹{item.price}</td>
                    <td className="text-right p-3 font-medium">₹{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{invoice.subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="text-primary">FREE</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CGST (2.5%)</span>
                <span>₹{invoice.cgst}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">SGST (2.5%)</span>
                <span>₹{invoice.sgst}</span>
              </div>
              <div className="flex justify-between font-semibold text-base pt-2 border-t border-border">
                <span>Total</span>
                <span className="text-primary">₹{invoice.total}</span>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-secondary rounded-lg p-4">
            <p className="font-semibold mb-2">Payment Information</p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Method</p>
                <p className="font-medium">{invoice.paymentMethod}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Status</p>
                <p className="font-medium text-primary">{invoice.paymentStatus}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Transaction ID</p>
                <p className="font-medium">{invoice.transactionId}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground pt-4 border-t border-border">
            <p>Thank you for your order!</p>
            <p className="mt-1">For any queries, contact us at support@milkdrop.in</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoicePage;
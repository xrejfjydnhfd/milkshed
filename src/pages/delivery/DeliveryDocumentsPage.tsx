import React, { useState } from 'react';
import { ArrowLeft, FileText, CheckCircle, Clock, AlertCircle, Upload, Eye, Camera, CreditCard, Car, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

interface Document {
  id: string;
  name: string;
  type: string;
  status: 'verified' | 'pending' | 'rejected' | 'not_uploaded';
  expiryDate?: string;
  rejectionReason?: string;
  documentNumber?: string;
  frontImage?: string;
  backImage?: string;
}

const DeliveryDocumentsPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [documents, setDocuments] = useState<Document[]>([
    { id: '1', name: 'Driving License', type: 'license', status: 'verified', expiryDate: '2025-06-15', documentNumber: 'DL-12345678901234' },
    { id: '2', name: 'Aadhar Card', type: 'aadhar', status: 'verified', documentNumber: '1234-5678-9012' },
    { id: '3', name: 'PAN Card', type: 'pan', status: 'pending', documentNumber: 'ABCDE1234F' },
    { id: '4', name: 'Vehicle RC', type: 'rc', status: 'rejected', rejectionReason: 'Image is blurry. Please upload a clear image.' },
    { id: '5', name: 'Vehicle Insurance', type: 'insurance', status: 'not_uploaded', expiryDate: '' },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return <Badge className="bg-green-500"><CheckCircle className="w-3 h-3 mr-1" /> Verified</Badge>;
      case 'pending':
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" /> Pending</Badge>;
      case 'rejected':
        return <Badge variant="destructive"><AlertCircle className="w-3 h-3 mr-1" /> Rejected</Badge>;
      default:
        return <Badge variant="outline">Not Uploaded</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-500" />;
      case 'rejected':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <FileText className="w-5 h-5 text-gray-400" />;
    }
  };

  const handleUpload = (docId: string) => {
    setDocuments(prev => prev.map(d => 
      d.id === docId ? { ...d, status: 'pending' as const } : d
    ));
    toast({ title: 'Document Uploaded', description: 'Your document is under review' });
  };

  const verifiedCount = documents.filter(d => d.status === 'verified').length;

  const getDocumentByType = (type: string) => documents.find(d => d.type === type);
  const licenseDoc = getDocumentByType('license');
  const aadharDoc = getDocumentByType('aadhar');
  const panDoc = getDocumentByType('pan');

  const renderDocumentUploadDialog = (doc: Document) => (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline" className="text-xs">
          <Upload className="w-3 h-3 mr-1" />
          {doc.status === 'rejected' ? 'Re-upload' : 'Upload'}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload {doc.name}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center">
            <Camera className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground mb-2">
              Take a clear photo or upload file
            </p>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id={`upload-${doc.id}`}
              onChange={() => handleUpload(doc.id)}
            />
            <label htmlFor={`upload-${doc.id}`}>
              <Button variant="outline" asChild>
                <span>Choose File</span>
              </Button>
            </label>
          </div>
          <Button 
            className="w-full bg-orange-500 hover:bg-orange-600"
            onClick={() => handleUpload(doc.id)}
          >
            Submit for Verification
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );

  const renderDocumentCard = (doc: Document) => (
    <Card key={doc.id}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              doc.status === 'verified' ? 'bg-green-100' :
              doc.status === 'pending' ? 'bg-amber-100' :
              doc.status === 'rejected' ? 'bg-red-100' : 'bg-gray-100'
            }`}>
              {getStatusIcon(doc.status)}
            </div>
            <div>
              <p className="font-medium">{doc.name}</p>
              {doc.documentNumber && (
                <p className="text-xs text-muted-foreground">{doc.documentNumber}</p>
              )}
              {doc.expiryDate && doc.status === 'verified' && (
                <p className="text-xs text-muted-foreground">Expires: {doc.expiryDate}</p>
              )}
              {doc.status === 'rejected' && doc.rejectionReason && (
                <p className="text-xs text-red-500">{doc.rejectionReason}</p>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            {getStatusBadge(doc.status)}
            {(doc.status === 'not_uploaded' || doc.status === 'rejected') && 
              renderDocumentUploadDialog(doc)
            }
            {doc.status === 'verified' && (
              <Button size="sm" variant="ghost" className="text-xs">
                <Eye className="w-3 h-3 mr-1" />
                View
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderDetailedDocumentView = (doc: Document | undefined, icon: React.ReactNode, title: string) => {
    if (!doc) return null;
    
    return (
      <div className="space-y-4">
        {/* Header Card */}
        <Card className={`${
          doc.status === 'verified' ? 'bg-green-50 border-green-200' :
          doc.status === 'pending' ? 'bg-amber-50 border-amber-200' :
          doc.status === 'rejected' ? 'bg-red-50 border-red-200' : 'bg-gray-50'
        }`}>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                doc.status === 'verified' ? 'bg-green-100' :
                doc.status === 'pending' ? 'bg-amber-100' :
                doc.status === 'rejected' ? 'bg-red-100' : 'bg-gray-100'
              }`}>
                {icon}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">{title}</h3>
                {getStatusBadge(doc.status)}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Document Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {doc.documentNumber && (
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-muted-foreground">Document Number</span>
                <span className="font-medium">{doc.documentNumber}</span>
              </div>
            )}
            {doc.expiryDate && (
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-muted-foreground">Expiry Date</span>
                <span className="font-medium">{doc.expiryDate}</span>
              </div>
            )}
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Status</span>
              {getStatusBadge(doc.status)}
            </div>
            {doc.status === 'rejected' && doc.rejectionReason && (
              <div className="bg-red-50 rounded-lg p-3">
                <p className="text-sm font-medium text-red-800">Rejection Reason:</p>
                <p className="text-sm text-red-700 mt-1">{doc.rejectionReason}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Document Images */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Document Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/2] bg-muted rounded-xl flex items-center justify-center">
                {doc.status === 'verified' || doc.status === 'pending' ? (
                  <div className="text-center">
                    <FileText className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Front Side</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Upload Front</p>
                  </div>
                )}
              </div>
              <div className="aspect-[3/2] bg-muted rounded-xl flex items-center justify-center">
                {doc.status === 'verified' || doc.status === 'pending' ? (
                  <div className="text-center">
                    <FileText className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Back Side</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-xs text-muted-foreground">Upload Back</p>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        {(doc.status === 'not_uploaded' || doc.status === 'rejected') && (
          <Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={() => handleUpload(doc.id)}>
            <Upload className="w-4 h-4 mr-2" />
            {doc.status === 'rejected' ? 'Re-upload Document' : 'Upload Document'}
          </Button>
        )}

        {doc.status === 'verified' && (
          <Button variant="outline" className="w-full">
            <Eye className="w-4 h-4 mr-2" />
            View Full Document
          </Button>
        )}
      </div>
    );
  };

  return (
    <div className="p-4 space-y-6 animate-fade-in pb-24">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="font-display font-bold text-xl">My Documents</h1>
      </div>

      {/* Progress Card */}
      <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Document Verification</p>
              <p className="text-2xl font-bold">{verifiedCount}/{documents.length} Verified</p>
            </div>
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
              <FileText className="w-8 h-8" />
            </div>
          </div>
          <div className="mt-4 bg-white/20 rounded-full h-2">
            <div 
              className="bg-white rounded-full h-2 transition-all" 
              style={{ width: `${(verifiedCount / documents.length) * 100}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Document Categories */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5 h-auto">
          <TabsTrigger value="all" className="text-xs py-2">All</TabsTrigger>
          <TabsTrigger value="license" className="text-xs py-2">DL</TabsTrigger>
          <TabsTrigger value="aadhar" className="text-xs py-2">Aadhar</TabsTrigger>
          <TabsTrigger value="pan" className="text-xs py-2">PAN</TabsTrigger>
          <TabsTrigger value="vehicle" className="text-xs py-2">Vehicle</TabsTrigger>
        </TabsList>

        {/* All Documents Tab */}
        <TabsContent value="all" className="mt-4 space-y-3">
          {documents.map(doc => renderDocumentCard(doc))}
        </TabsContent>

        {/* Driving License Tab */}
        <TabsContent value="license" className="mt-4">
          {renderDetailedDocumentView(
            licenseDoc,
            <Car className="w-8 h-8 text-blue-600" />,
            'Driving License'
          )}
        </TabsContent>

        {/* Aadhar Card Tab */}
        <TabsContent value="aadhar" className="mt-4">
          {renderDetailedDocumentView(
            aadharDoc,
            <UserCheck className="w-8 h-8 text-purple-600" />,
            'Aadhar Card'
          )}
        </TabsContent>

        {/* PAN Card Tab */}
        <TabsContent value="pan" className="mt-4">
          {renderDetailedDocumentView(
            panDoc,
            <CreditCard className="w-8 h-8 text-green-600" />,
            'PAN Card'
          )}
        </TabsContent>

        {/* Vehicle Documents Tab */}
        <TabsContent value="vehicle" className="mt-4 space-y-3">
          {documents.filter(d => d.type === 'rc' || d.type === 'insurance').map(doc => renderDocumentCard(doc))}
        </TabsContent>
      </Tabs>

      {/* Note */}
      <Card className="bg-amber-50 border-amber-200">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-amber-800">Important</p>
              <p className="text-xs text-amber-700 mt-1">
                Keep your documents updated. Expired documents may affect your ability to receive orders.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DeliveryDocumentsPage;

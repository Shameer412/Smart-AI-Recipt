import { useState } from 'react';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UploadCloud, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function UploadCard({ onUploadSuccess }) {
  const [files, setFiles] = useState([]); // Array state
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleFileChange = (e) => {
    // FileList ko Array mein convert karein
    setFiles(Array.from(e.target.files));
    setStatus(null);
  };

  const handleUpload = async () => {
    if (files.length === 0) return;

    setLoading(true);
    const formData = new FormData();
    
    // 👇 Loop chala kar saari files append karein
    files.forEach((file) => {
        // Backend mein humne 'images' naam rakha hai
        formData.append('images', file); 
    });

    try {
      await api.post('/receipts/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      
      setStatus('success');
      setFiles([]); // Clear list
      
      // UI thoda wait karke refresh kare taake DB update ho jaye
      setTimeout(() => {
          if (onUploadSuccess) onUploadSuccess();
      }, 1000);
      
    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto mt-10 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UploadCloud className="w-6 h-6 text-blue-600" />
          Bulk Upload Receipts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        
        <div className="grid w-full items-center gap-1.5">
          {/* 👇 Multiple attribute add kiya */}
          <Input 
            type="file" 
            accept="image/*"
            multiple 
            onChange={handleFileChange} 
            className="cursor-pointer"
          />
          <p className="text-xs text-gray-500">
            Selected: {files.length} files
          </p>
        </div>

        <Button 
          onClick={handleUpload} 
          disabled={files.length === 0 || loading} 
          className="w-full bg-blue-600 hover:bg-blue-700"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Uploading {files.length} Files...
            </>
          ) : (
            `Scan ${files.length > 0 ? files.length : ''} Receipts`
          )}
        </Button>

        {status === 'success' && (
          <Alert className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="h-4 w-4" />
            <AlertTitle>Success!</AlertTitle>
            <AlertDescription>All files queued for processing.</AlertDescription>
          </Alert>
        )}

        {status === 'error' && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Upload failed. Please try again.</AlertDescription>
          </Alert>
        )}

      </CardContent>
    </Card>
  );
}
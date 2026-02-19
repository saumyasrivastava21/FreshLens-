import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload as UploadIcon, X, CheckCircle2, Loader2 } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { FoodItem } from '@/types';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const Upload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<FoodItem | null>(null);
  const { addFoodItem } = useAppStore();
  const navigate = useNavigate();

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    setUploadedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const processImage = async () => {
    if (!uploadedFile) return;

    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResult: FoodItem = {
        id: Date.now().toString(),
        name: 'Fresh Apple',
        image: preview || '',
        freshness: 'fresh',
        confidence: Math.floor(Math.random() * 20) + 80,
        daysLeft: Math.floor(Math.random() * 7) + 1,
        category: 'Fruits',
        uploadedAt: new Date().toISOString(),
      };

      setResult(mockResult);
      addFoodItem(mockResult);
      setIsProcessing(false);
      toast.success('Image processed successfully!');
    }, 2000);
  };

  const resetUpload = () => {
    setUploadedFile(null);
    setPreview(null);
    setResult(null);
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl font-bold mb-2">Upload Image</h1>
        <p className="text-muted-foreground">Upload a photo to analyze food freshness</p>
      </motion.div>

      {!preview ? (
        <Card className="glass-card">
          <CardContent className="p-12">
            <div
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-200 ${
                dragActive
                  ? 'border-primary bg-primary/5 scale-105'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <UploadIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Drag & drop your image</h3>
              <p className="text-muted-foreground mb-6">or click to browse</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileInput}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
  <Button type="button">
    Select File
  </Button>
</label>

            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Preview</CardTitle>
                <Button variant="ghost" size="icon" onClick={resetUpload}>
                  <X className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent>
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
                <Button
                  onClick={processImage}
                  disabled={isProcessing}
                  className="w-full mt-4"
                  size="lg"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <UploadIcon className="mr-2 h-4 w-4" />
                      Analyze Image
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {isProcessing && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-card">
                <CardContent className="p-12 text-center">
                  <Loader2 className="h-16 w-16 mx-auto mb-4 animate-spin text-primary" />
                  <h3 className="text-xl font-semibold mb-2">Analyzing...</h3>
                  <p className="text-muted-foreground">
                    Our AI is detecting freshness patterns
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {result && !isProcessing && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mr-2" />
                    Analysis Complete
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Item Name</p>
                    <p className="text-lg font-semibold">{result.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Freshness</p>
                    <p className="text-lg font-semibold capitalize">{result.freshness}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Confidence</p>
                    <p className="text-lg font-semibold">{result.confidence}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Days Left</p>
                    <p className="text-lg font-semibold">{result.daysLeft} days</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Category</p>
                    <p className="text-lg font-semibold">{result.category}</p>
                  </div>
                  <Button
                    onClick={() => navigate('/dashboard')}
                    className="w-full"
                    size="lg"
                  >
                    View in Dashboard
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};


import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ImageUploadProps {
  value?: string;
  onChange: (value: string) => void;
  className?: string;
}

export function ImageUpload({ value, onChange, className }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | undefined>(value);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setPreview(base64String);
        onChange(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(undefined);
    onChange('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div 
      className={`relative border-2 border-dashed rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-accent/50 transition-colors overflow-hidden ${className} ${preview ? 'border-primary/50' : 'border-muted'}`}
      onClick={() => fileInputRef.current?.click()}
    >
      <input 
        type="file" 
        className="hidden" 
        ref={fileInputRef} 
        accept="image/*" 
        onChange={handleFileChange} 
      />
      
      {preview ? (
        <>
          <img src={preview} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <Button 
            variant="destructive" 
            size="icon" 
            className="absolute top-2 right-2 h-8 w-8 rounded-full shadow-lg"
            onClick={handleRemove}
          >
            <X size={16} />
          </Button>
        </>
      ) : (
        <div className="flex flex-col items-center gap-2 p-6 text-muted-foreground">
          <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
            <Upload size={24} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium">Klik untuk upload gambar</p>
            <p className="text-xs">PNG, JPG up to 2MB</p>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useCallback } from 'react';
import { UploadCloudIcon } from './icons';

interface VideoUploadProps {
  onFilesSelect: (files: File[]) => void;
}

const VideoUpload: React.FC<VideoUploadProps> = ({ onFilesSelect }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      onFilesSelect(Array.from(event.target.files));
      event.target.value = ''; // Reset input to allow re-uploading the same file
    }
  }, [onFilesSelect]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      onFilesSelect(Array.from(event.dataTransfer.files));
      event.dataTransfer.clearData();
    }
  }, [onFilesSelect]);

  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="p-4 md:p-8 text-center container mx-auto">
      <label
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="cursor-pointer flex flex-col items-center justify-center w-full h-64 border-2 border-gray-600 border-dashed rounded-lg bg-gray-800/50 hover:bg-gray-800 transition-colors"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <UploadCloudIcon className="w-12 h-12 mb-3 text-gray-400" />
          <p className="mb-2 text-sm text-gray-400">
            <span className="font-semibold text-indigo-400">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-500">MP4, MOV, AVI, or WEBM</p>
        </div>
        <input 
          id="dropzone-file" 
          type="file" 
          className="hidden" 
          multiple 
          accept="video/*"
          onChange={handleFileChange} 
        />
      </label>
    </div>
  );
};

export default VideoUpload;

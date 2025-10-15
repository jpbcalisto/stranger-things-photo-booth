import React, { useRef } from 'react';
import { UploadIcon } from './Icon';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  onSubmit: () => void;
  isProcessing: boolean;
  selectedImagePreview: string | null;
  selectedStyle: string;
  onStyleChange: (style: string) => void;
  selectedEmotion: string;
  onEmotionChange: (emotion: string) => void;
  characterName: string;
  onNameChange: (name: string) => void;
}

const STYLES = [
  'Surprise Me', 
  'Eleven', 
  'Mike Wheeler',
  'Will Byers',
  'Dustin', 
  'Lucas Sinclair',
  'Max Mayfield',
  'Steve Harrington', 
  'Nancy Wheeler',
  'Jonathan Byers',
  'Robin Buckley',
  'Eddie Munson',
  'Billy Hargrove',
  'Jim Hopper'
];

const EMOTIONS = [
  'Match Original',
  'Happy',
  'Sad',
  'Angry',
  'Surprised',
  'Scared',
  'Determined'
];


const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImageSelect, 
  onSubmit, 
  isProcessing, 
  selectedImagePreview,
  selectedStyle,
  onStyleChange,
  selectedEmotion,
  onEmotionChange,
  characterName,
  onNameChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-zinc-800/50 border-2 border-dashed border-zinc-600 rounded-xl p-8 text-center transition-all duration-300 hover:border-red-500 hover:bg-zinc-800">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      
      {selectedImagePreview ? (
        <div className="flex flex-col items-center space-y-6">
          <img src={selectedImagePreview} alt="Selected preview" className="max-h-60 w-auto rounded-lg shadow-lg shadow-black/50" />
          
          <div className="w-full">
            <label htmlFor="style-select" className="block font-bungee text-lg text-zinc-300 mb-3 text-center">
              Choose Your Style
            </label>
            <div className="relative">
              <select
                id="style-select"
                value={selectedStyle}
                onChange={(e) => onStyleChange(e.target.value)}
                className="w-full bg-zinc-700 border-2 border-zinc-600 text-white p-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none cursor-pointer"
              >
                {STYLES.map(style => (
                  <option key={style} value={style} className="bg-zinc-800 text-white py-2">
                    {style}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-zinc-300">
                 <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                 </svg>
              </div>
            </div>
          </div>

           <div className="w-full">
            <label htmlFor="emotion-select" className="block font-bungee text-lg text-zinc-300 mb-3 text-center">
              Set the Mood
            </label>
            <div className="relative">
              <select
                id="emotion-select"
                value={selectedEmotion}
                onChange={(e) => onEmotionChange(e.target.value)}
                className="w-full bg-zinc-700 border-2 border-zinc-600 text-white p-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 appearance-none cursor-pointer"
              >
                {EMOTIONS.map(emotion => (
                  <option key={emotion} value={emotion} className="bg-zinc-800 text-white py-2">
                    {emotion}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-zinc-300">
                 <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                 </svg>
              </div>
            </div>
          </div>

           <div className="w-full">
            <label htmlFor="name-input" className="block font-bungee text-lg text-zinc-300 mb-3 text-center">
              Add a Name (Optional)
            </label>
             <input
                id="name-input"
                type="text"
                value={characterName}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="e.g. MAD MAX"
                className="w-full bg-zinc-700 border-2 border-zinc-600 text-white p-3 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 placeholder:text-zinc-500"
              />
          </div>


          <button
            onClick={onSubmit}
            disabled={isProcessing}
            className="w-full font-bungee text-lg bg-red-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-red-700 disabled:bg-red-900 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 disabled:scale-100"
          >
            {isProcessing ? 'Entering the Upside Down...' : 'Transform Me'}
          </button>
        </div>
      ) : (
        <div 
          className="flex flex-col items-center justify-center space-y-4 cursor-pointer" 
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          <UploadIcon className="w-12 h-12 text-zinc-400" />
          <p className="text-zinc-300">
            <span className="font-semibold text-red-500">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-zinc-500">PNG, JPG, or WEBP</p>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
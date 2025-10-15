import React from 'react';
import { DownloadIcon } from './Icon';

interface ResultDisplayProps {
  originalImage: string;
  generatedImage: string;
  generatedText: string | null;
  onReset: () => void;
}

const ResultCard: React.FC<{ imageUrl: string; label: string }> = ({ imageUrl, label }) => (
  <div className="flex flex-col items-center space-y-3">
    <h3 className="font-bungee text-xl text-zinc-300 tracking-wide">{label}</h3>
    <div className="bg-zinc-800 p-2 rounded-lg shadow-lg shadow-black/50 border border-zinc-700">
      <img src={imageUrl} alt={label} className="rounded-md w-full max-w-sm" />
    </div>
  </div>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, generatedImage, generatedText, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    // Extract file extension from mime type (e.g., image/png -> png)
    const fileExtension = generatedImage.split(';')[0].split('/')[1] || 'png';
    link.download = `stranger-you.${fileExtension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full flex flex-col items-center space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
        <ResultCard imageUrl={originalImage} label="You" />
        <ResultCard imageUrl={generatedImage} label="Stranger You" />
      </div>
      {generatedText && (
         <div className="w-full max-w-5xl bg-zinc-800/50 p-4 rounded-lg border border-zinc-700">
            <p className="text-zinc-300 italic">{generatedText}</p>
         </div>
      )}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <button
          onClick={handleDownload}
          className="font-bungee text-lg bg-red-600 text-white py-3 px-8 rounded-lg shadow-md hover:bg-red-700 transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
        >
          <DownloadIcon className="w-5 h-5" />
          Download
        </button>
        <button
          onClick={onReset}
          className="font-bungee text-lg bg-zinc-600 text-white py-3 px-8 rounded-lg shadow-md hover:bg-zinc-700 transition-all duration-300 transform hover:scale-105"
        >
          Try Another
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
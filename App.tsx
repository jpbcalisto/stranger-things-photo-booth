import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { toBase64, addNameToImage } from './utils/fileUtils';
import { transformImage } from './services/geminiService';

const App: React.FC = () => {
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('Surprise Me');
  const [selectedEmotion, setSelectedEmotion] = useState<string>('Match Original');
  const [characterName, setCharacterName] = useState<string>('');

  const handleImageSelect = (file: File) => {
    setOriginalImageFile(file);
    setOriginalImagePreview(URL.createObjectURL(file));
    setGeneratedImage(null);
    setError(null);
  };

  const handleTransform = useCallback(async () => {
    if (!originalImageFile) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);
    setGeneratedText(null);

    try {
      const base64Image = await toBase64(originalImageFile);
      const result = await transformImage(base64Image, originalImageFile.type, selectedStyle, selectedEmotion);
      
      let finalImageUrl = result.imageUrl;
      if (characterName.trim()) {
        finalImageUrl = await addNameToImage(result.imageUrl, characterName.trim());
      }

      setGeneratedImage(finalImageUrl);
      setGeneratedText(result.text);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Transformation failed. The AI might be busy. Please try again. (${errorMessage})`);
    } finally {
      setIsLoading(false);
    }
  }, [originalImageFile, selectedStyle, selectedEmotion, characterName]);

  const handleReset = () => {
    setOriginalImageFile(null);
    setOriginalImagePreview(null);
    setGeneratedImage(null);
    setGeneratedText(null);
    setError(null);
    setIsLoading(false);
    setSelectedStyle('Surprise Me');
    setSelectedEmotion('Match Original');
    setCharacterName('');
  };
  
  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
       return (
        <div className="text-center p-6 bg-red-900/50 border border-red-700 rounded-lg max-w-lg">
          <p className="text-red-300">{error}</p>
          <button
            onClick={handleReset}
            className="mt-4 font-bungee text-sm bg-zinc-600 text-white py-2 px-4 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      );
    }
    if (generatedImage && originalImagePreview) {
      return (
        <ResultDisplay
          originalImage={originalImagePreview}
          generatedImage={generatedImage}
          generatedText={generatedText}
          onReset={handleReset}
        />
      );
    }
    return (
      <ImageUploader
        onImageSelect={handleImageSelect}
        onSubmit={handleTransform}
        isProcessing={isLoading}
        selectedImagePreview={originalImagePreview}
        selectedStyle={selectedStyle}
        onStyleChange={setSelectedStyle}
        selectedEmotion={selectedEmotion}
        onEmotionChange={setSelectedEmotion}
        characterName={characterName}
        onNameChange={setCharacterName}
      />
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white p-4 sm:p-6 lg:p-8 flex flex-col items-center">
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <main className="mt-8 flex justify-center">
          {renderContent()}
        </main>
        <footer className="text-center text-zinc-600 mt-12 pb-4 text-sm">
          <p>Powered by Gemini. Not affiliated with Netflix or Stranger Things.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
export const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // The result is a data URL like "data:image/png;base64,iVBORw0KGgo...",
        // we just need the base64 part.
        resolve(reader.result.split(',')[1]);
      } else {
        reject(new Error('Failed to convert file to base64.'));
      }
    };
    reader.onerror = (error) => reject(error);
  });

export const addNameToImage = (imageUrl: string, name: string): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    // Ensure custom fonts are loaded before using them on canvas
    await document.fonts.ready;

    const image = new Image();
    image.src = imageUrl;

    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Could not get canvas context'));
      }

      // 1. Draw original image
      ctx.drawImage(image, 0, 0);

      // 2. Set text styles
      // Dynamic font size based on image width, with a minimum size
      const fontSize = Math.max(24, Math.floor(image.width / 15));
      ctx.font = `${fontSize}px Bungee`;
      ctx.fillStyle = '#EF4444'; // Tailwind red-500 for consistency
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      // 3. Add retro glow effect
      ctx.shadowColor = '#DC2626'; // red-600
      ctx.shadowBlur = 20;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      
      // Add a subtle outline to improve readability
      ctx.strokeStyle = '#18181b'; // zinc-900
      ctx.lineWidth = fontSize / 15;

      // 4. Calculate position (bottom center)
      const xPosition = canvas.width / 2;
      const yPosition = canvas.height - (fontSize * 0.5);

      // 5. Draw text (stroke for outline, then fill for color)
      ctx.strokeText(name.toUpperCase(), xPosition, yPosition);
      ctx.fillText(name.toUpperCase(), xPosition, yPosition);

      // 6. Resolve with the new image data URL
      resolve(canvas.toDataURL());
    };

    image.onerror = () => {
      reject(new Error('Failed to load image for canvas processing.'));
    };
  });
};

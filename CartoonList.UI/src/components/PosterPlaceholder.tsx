import { ImageOff } from 'lucide-react';

function PosterPlaceholder() {
  return (
    <div className="bg-base-200 w-full h-full flex flex-col items-center justify-center gap-3">
      <ImageOff size={36} className="text-primary" />
      <span className="text-sm text-base-content/70">No poster available</span>
    </div>
  );
}

export default PosterPlaceholder;

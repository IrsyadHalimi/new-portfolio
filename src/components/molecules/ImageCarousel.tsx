import { memo } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface ImageCarouselProps {
  images: readonly string[];
  currentIndex: number;
  title: string;
  previousLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
}

export const ImageCarousel = memo(function ImageCarousel({
  images,
  currentIndex,
  title,
  previousLabel,
  nextLabel,
  onPrev,
  onNext,
  onSelectIndex,
}: ImageCarouselProps) {
  const safeIndex = images.length > 0 ? currentIndex % images.length : 0;
  const activeImage = images[safeIndex];
  const hasMultipleImages = images.length > 1;

  return (
    <div className="md:w-3/5 bg-gray-900 relative flex items-center justify-center min-h-[300px] md:min-h-[450px]">
      {activeImage && (
        <AnimatePresence mode="wait">
          <motion.img
            key={safeIndex}
            src={activeImage}
            alt={`${title} screenshot ${safeIndex + 1} of ${images.length}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full h-full object-contain p-2 max-h-[500px]"
          />
        </AnimatePresence>
      )}

      {hasMultipleImages && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label={previousLabel}
            className="absolute left-3 bg-black/50 hover:bg-black/80 text-white w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition-colors select-none cursor-pointer"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label={nextLabel}
            className="absolute right-3 bg-black/50 hover:bg-black/80 text-white w-9 h-9 rounded-full flex items-center justify-center text-lg font-bold transition-colors select-none cursor-pointer"
          >
            ›
          </button>

          <div
            className="absolute bottom-4 flex gap-1.5 justify-center w-full"
            role="tablist"
            aria-label={`${title} screenshots`}
          >
            {images.map((_, dotIdx) => {
              const isSelected = safeIndex === dotIdx;
              return (
                <button
                  key={dotIdx}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`View screenshot ${dotIdx + 1}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectIndex(dotIdx);
                  }}
                  className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: isSelected ? '16px' : '8px',
                    backgroundColor: isSelected
                      ? 'var(--theme-color)'
                      : 'rgba(255,255,255,0.4)',
                  }}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
});

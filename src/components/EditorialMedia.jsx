import { useState } from 'react';
import { EditorialPlaceholder } from './EditorialPlaceholder';

const ASPECT_CLASSES = {
  '4/5': 'aspect-[4/5]',
  '4/3': 'aspect-[4/3]',
  '16/10': 'aspect-[16/10]',
  '16/9': 'aspect-video',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
};

/**
 * Renders a real photograph when `src` is provided and loads cleanly,
 * automatically falling back to <EditorialPlaceholder /> if missing or broken.
 */
export function EditorialMedia({
  src,
  alt,
  label,
  category = 'Culinary',
  aspectRatio = '4/3',
  className = '',
  imgClassName = '',
  priority = false,
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <EditorialPlaceholder
        label={label || alt || 'Rumah Santai Mama'}
        category={category}
        aspectRatio={aspectRatio}
        className={className}
      />
    );
  }

  const aspectClass = ASPECT_CLASSES[aspectRatio] || 'aspect-[4/3]';

  return (
    <div className={`relative overflow-hidden bg-[#ECE3D5] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt || label || 'Rumah Santai Mama dish'}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

import { useState } from "react";

const ImageCard = ({ item, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Optional per-item zoom for thumbnails whose subject floats in whitespace.
  const baseScale = item.thumbnailScale || 1;
  const imageSrc = item.thumbnailImage || item.image;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative overflow-hidden rounded-lg cursor-pointer aspect-square"
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={item.title}
          className="w-full h-full object-cover"
          style={{
            transform: `scale(${isHovered ? baseScale * 1.05 : baseScale})`,
            transformOrigin: item.thumbnailPosition || 'center',
            transition: 'transform 0.3s ease',
          }}
        />
      ) : (
        <div className="w-full h-full bg-gray-100 flex items-center justify-center p-4">
          <span className="text-gray-400 text-sm font-medium text-center">{item.title}</span>
        </div>
      )}
      <div
        className="absolute inset-0 flex flex-col justify-center items-center p-6 text-center"
        style={{
          backgroundColor: isHovered ? 'rgba(0, 0, 0, 0.6)' : 'rgba(0, 0, 0, 0)',
          opacity: isHovered ? 1 : 0,
          transition: 'all 0.3s ease',
        }}
      >
        <h3 className="text-white text-lg font-semibold mb-2">{item.title}</h3>
        {item.company && <p className="text-white text-sm mb-3">{item.company}</p>}
        <p className="text-white text-sm leading-relaxed">{item.shortDesc}</p>
      </div>
    </div>
  );
};

export default ImageCard;

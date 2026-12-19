import { useState } from "react";
import { X } from "lucide-react";
import formatText from "../utils/formatText";

const getImageSizeClass = (size) => {
  const sizes = {
    small: "w-48",
    medium: "max-w-md",
    large: "max-w-2xl",
    full: "w-full",
  };
  return sizes[size] || sizes["full"];
};

const TextBlock = ({ text, bullets }) => (
  <div className="mb-6 last:mb-0">
    {text && (
      <p className="text-lg text-gray-700 leading-relaxed mb-4">{formatText(text)}</p>
    )}
    {bullets && bullets.length > 0 && (
      <ul className="list-disc list-inside space-y-2 text-gray-700">
        {bullets.map((bullet, idx) => (
          <li key={idx} className="text-base leading-relaxed">{formatText(bullet)}</li>
        ))}
      </ul>
    )}
  </div>
);

const Lightbox = ({ src, caption, onClose }) => (
  <div
    className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4 cursor-zoom-out"
    onClick={onClose}
  >
    <button
      onClick={onClose}
      className="absolute top-6 right-6 text-white hover:text-gray-300"
      aria-label="Close"
    >
      <X size={32} />
    </button>
    <figure className="max-w-5xl max-h-full">
      <img
        src={src}
        alt={caption || "Enlarged content"}
        className="max-w-full max-h-[85vh] object-contain mx-auto rounded"
        onClick={(e) => e.stopPropagation()}
      />
      {caption && (
        <figcaption className="text-center text-gray-300 text-sm mt-3">{caption}</figcaption>
      )}
    </figure>
  </div>
);

const ZoomableImage = ({ src, caption, className }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <img
        src={src}
        alt={caption || "Section content"}
        onClick={() => setOpen(true)}
        className={`${className} cursor-zoom-in hover:opacity-90 transition-opacity`}
      />
      {open && <Lightbox src={src} caption={caption} onClose={() => setOpen(false)} />}
    </>
  );
};

const DataTable = ({ headers, rows, caption }) => (
  <div className="mb-6 last:mb-0">
    {caption && <p className="text-base font-semibold text-gray-800 mb-2">{caption}</p>}
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm text-left border-collapse">
        {headers && headers.length > 0 && (
          <thead>
            <tr className="bg-gray-100">
              {headers.map((h, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 font-semibold text-gray-800 border-b border-gray-200 whitespace-normal align-top"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-gray-50" : ""}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-4 py-3 text-gray-700 border-b border-gray-100 align-top whitespace-normal"
                >
                  {typeof cell === "string" ? formatText(cell) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const ContentSection = ({ content }) => {
  if (!content) return null;

  const {
    text,
    bullets,
    image,
    imageCaption,
    images,
    layout = "text-left",
    imagePosition = "right",
    imageSize = "full",
    textBlocks,
    table,
    todo,
  } = content;

  const renderBlocks = () =>
    textBlocks && textBlocks.length > 0
      ? textBlocks.map((block, idx) => (
          <TextBlock key={idx} text={block.text} bullets={block.bullets} />
        ))
      : <TextBlock text={text} bullets={bullets} />;

  const renderTable = () =>
    table && (
      <DataTable headers={table.headers} rows={table.rows} caption={table.caption} />
    );

  const renderTodo = () =>
    todo && (
      <div className="mb-6 last:mb-0 px-4 py-3 bg-amber-50 border border-dashed border-amber-300 rounded-lg text-amber-800 text-sm font-medium">
        TODO: {todo}
      </div>
    );

  const renderGallery = () =>
    images && images.length > 0 && (
      <div className="mt-6 space-y-6">
        {images.map((img, idx) => (
          <div key={idx}>
            <ZoomableImage
              src={typeof img === "string" ? img : img.src}
              caption={typeof img === "string" ? undefined : img.caption}
              className={`${getImageSizeClass(imageSize)} w-full mx-auto rounded-lg border border-gray-200 block`}
            />
            {typeof img !== "string" && img.caption && (
              <p className="text-sm text-gray-500 mt-2 text-center">{img.caption}</p>
            )}
          </div>
        ))}
      </div>
    );

  if (layout === "side-by-side" && image) {
    return (
      <div
        className={`flex flex-col ${
          imagePosition === "right" ? "md:flex-row" : "md:flex-row-reverse"
        } gap-8 items-start`}
      >
        <div className="flex-1">
          {renderBlocks()}
          {renderTable()}
          {renderTodo()}
        </div>
        <div className="flex-1">
          <ZoomableImage
            src={image}
            caption={imageCaption}
            className={`${getImageSizeClass(imageSize)} rounded-lg border border-gray-200`}
          />
          {imageCaption && <p className="text-sm text-gray-500 mt-2">{imageCaption}</p>}
        </div>
      </div>
    );
  }

  return (
    <>
      {renderBlocks()}
      {renderTable()}
      {renderTodo()}
      {image && layout === "text-left" && (
        <div className="mt-6">
          <ZoomableImage
            src={image}
            caption={imageCaption}
            className={`${getImageSizeClass(imageSize)} rounded-lg border border-gray-200 mx-auto block`}
          />
          {imageCaption && (
            <p className="text-sm text-gray-500 mt-2 text-center">{imageCaption}</p>
          )}
        </div>
      )}
      {renderGallery()}
    </>
  );
};

export default ContentSection;

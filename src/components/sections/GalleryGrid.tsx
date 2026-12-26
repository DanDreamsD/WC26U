import { Camera } from "lucide-react";

interface GalleryGridProps {
  photos: string[];
  placeholderCount?: number;
  className?: string;
}

export function GalleryGrid({ photos, placeholderCount = 6, className = "" }: GalleryGridProps) {
  const items: (string | null)[] = photos.length
    ? photos
    : Array.from({ length: placeholderCount }, () => null);

  return (
    <div className={`grid grid-cols-2 gap-3 md:grid-cols-3 ${className}`}>
      {items.map((src, index) =>
        src ? (
          <div
            key={`${src}-${index}`}
            className={`group relative aspect-[4/3] overflow-hidden ${index % 2 ? "leaf-left" : "leaf-right"}`}
          >
            <img
              src={src}
              alt={`Foto ${index + 1} de CEIISE`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          </div>
        ) : (
          <div
            key={`placeholder-${index}`}
            className={`reveal flex aspect-[4/3] flex-col items-center justify-center border border-brand-bright/40 bg-secondary/40 p-4 text-center ${index % 2 ? "leaf-left" : "leaf-right"}`}
          >
            <Camera className="mb-3 h-8 w-8 text-brand-bright" />
            <p className="text-xs font-semibold text-muted-foreground">Foto próximamente</p>
          </div>
        ),
      )}
    </div>
  );
}

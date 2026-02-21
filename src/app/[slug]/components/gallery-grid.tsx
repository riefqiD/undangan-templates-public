"use client";

import { useState } from "react";
import { X } from "lucide-react";

type GalleryMode = "grid" | "marquee";

export default function GalleryGrid({ images, mode = "grid" }: { images: string[]; mode?: GalleryMode }) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const marqueeImages =
        mode === "marquee" && images.length === 1
            ? [images[0], images[0], images[0]]
            : images;

    return (
        <>
            {mode === "marquee" ? (
                <div className={`gallery-marquee ${selectedImage ? "is-lightbox-open" : ""}`}>
                    <div className={`gallery-marquee-runner ${selectedImage ? "is-paused" : ""}`}>
                        {[0, 1].map((cloneIndex) => (
                            <div
                                key={`strip-${cloneIndex}`}
                                className="gallery-marquee-strip"
                                aria-hidden={cloneIndex === 1}
                            >
                                {marqueeImages.map((url, idx) => (
                                    <button
                                        key={`marquee-${cloneIndex}-${idx}`}
                                        type="button"
                                        className="gallery-marquee-item"
                                        onClick={() => setSelectedImage(url)}
                                        tabIndex={cloneIndex === 1 ? -1 : 0}
                                        aria-label={`Open gallery photo ${idx + 1}`}
                                    >
                                        <img
                                            src={url}
                                            alt={`Gallery ${idx + 1}`}
                                            className="gallery-marquee-image"
                                            loading="lazy"
                                        />
                                    </button>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${selectedImage ? 'blur-sm transition-all' : ''}`}>
                    {images.map((url, idx) => (
                        <button
                            key={idx}
                            type="button"
                            className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity shadow-sm bg-gray-200 text-left"
                            onClick={() => setSelectedImage(url)}
                            aria-label={`Open gallery photo ${idx + 1}`}
                        >
                            <img
                                src={url}
                                alt={`Gallery ${idx + 1}`}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox */}
            {selectedImage && (
                <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
                    <button className="absolute top-4 right-4 text-white hover:text-gray-300">
                        <X size={32} />
                    </button>
                    <img
                        src={selectedImage}
                        alt="Full View"
                        className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl"
                    />
                </div>
            )}
        </>
    );
}

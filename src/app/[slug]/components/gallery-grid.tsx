"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function GalleryGrid({ images }: { images: string[] }) {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <>
            <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${selectedImage ? 'blur-sm transition-all' : ''}`}>
                {images.map((url, idx) => (
                    <div
                        key={idx}
                        className="aspect-square rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity shadow-sm bg-gray-200"
                        onClick={() => setSelectedImage(url)}
                    >
                        <img
                            src={url}
                            alt={`Gallery ${idx}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>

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

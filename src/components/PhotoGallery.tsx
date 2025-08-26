import { useState } from "react";
import { X } from "lucide-react";
import couplePortrait from "@/assets/couple-portrait.jpg";
import weddingHero from "@/assets/wedding-hero.jpg";
import ceremonyVenue from "@/assets/ceremony-venue.jpg";
import receptionVenue from "@/assets/reception-venue.jpg";

const PhotoGallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { src: couplePortrait, alt: "Milan & Ellen Portrait" },
    { src: weddingHero, alt: "Romantic Moment" },
    { src: ceremonyVenue, alt: "Ceremony Venue" },
    { src: receptionVenue, alt: "Reception Venue" },
    { src: couplePortrait, alt: "Engagement Photos" },
    { src: weddingHero, alt: "Wedding Preparation" },
    { src: ceremonyVenue, alt: "Wedding Details" },
    { src: receptionVenue, alt: "Celebration" },
    { src: couplePortrait, alt: "Love Story" },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="wedding-heading text-3xl md:text-4xl font-bold mb-4">
            Galerie photo
          </h2>
          <p className="wedding-body text-lg max-w-2xl mx-auto">
            Des moments qui reflètent l’essence de notre histoire d’amour et le
            chemin vers notre grand jour
          </p>
          <div className="wedding-divider"></div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="aspect-square rounded-lg overflow-hidden shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Modal for enlarged image */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
              >
                <X className="h-8 w-8" />
              </button>
              <img
                src={selectedImage}
                alt="Gallery Image"
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PhotoGallery;

import { gsap } from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import "./Gallery.css";

function Gallery({ isActive }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [photosRevealed, setPhotosRevealed] = useState(false);

  const photosRef = useRef([]);
  const lightboxImgRef = useRef(null);

  const photos = [
    {
      src: "/images/pic1.JPG",
      alt: "Our first date",
      caption: "Our first date 💕",
    },
    {
      src: "/images/pic2.jpg",
      alt: "That smile",
      caption: "The smile I fell for 😭💖",
    },
    {
      src: "/images/pic3.jpeg",
      alt: "Random day",
      caption: "A random day, but my favorite ✨",
    },
    {
      src: "/images/pic4.jpeg",
      alt: "Adventure",
      caption: "Every adventure feels better with you 🌍",
    },
    {
      src: "/images/pic5.jpeg",
      alt: "Food date",
      caption: "Food dates + you = perfect ❤️",
    },
    {
      src: "/images/pic6.jpeg",
      alt: "Forever us",
      caption: "More memories loading forever ♾️",
    },
  ];

  // Animate photos when gallery becomes active
  useEffect(() => {
    if (isActive && !photosRevealed) {
      setPhotosRevealed(true);

      gsap.fromTo(
        photosRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "power2.out",
        }
      );
    }
  }, [isActive, photosRevealed]);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);

    if (lightboxImgRef.current) {
      gsap.fromTo(
        lightboxImgRef.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [lightboxOpen]);

  const showNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const showPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, showNext, showPrev, closeLightbox]);

  return (
    <section className="gallery">
      <h2>📸 Our Beautiful Memories</h2>

      <div className="photos">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="photo-card"
            ref={(el) => (photosRef.current[index] = el)}
          >
            <div className="image-wrapper">
              <img
                src={photo.src}
                alt={photo.alt}
                onClick={() => openLightbox(index)}
                loading="lazy"
              />
              <span className="tap-hint">Tap to view 💕</span>
            </div>

            <p className="caption">{photo.caption}</p>
          </div>
        ))}
      </div>

      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <img
            ref={lightboxImgRef}
            src={photos[currentIndex].src}
            alt={photos[currentIndex].alt}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="lightbox-caption">
            {photos[currentIndex].caption}
          </p>

          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close"
          >
            ✖
          </button>

          <button
            className="nav-btn nav-prev"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
          >
            ‹
          </button>

          <button
            className="nav-btn nav-next"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;

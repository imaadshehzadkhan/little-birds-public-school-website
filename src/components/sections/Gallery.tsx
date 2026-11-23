"use client";
import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { useState, useEffect } from "react";
import Image from "next/image";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

type GalleryImage = {
  id: number;
  title: string;
  image_url: string;
  category: string;
};

export default function Gallery() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/gallery.php`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setImages(data.data);
        }
      })
      .catch(err => console.error("Failed to fetch gallery", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="gallery" className="section-padding bg-school-lightbg">
      <div className="container-max">
        <SectionTitle
          tag="Gallery"
          title="Life at"
          highlight="LBPS"
          subtitle="A glimpse into the vibrant, enriching, and joyful life at Little Buds Public School — from classrooms to playgrounds."
        />

        {loading ? (
          <div className="text-center text-slate-500 py-20">Loading gallery...</div>
        ) : images.length === 0 ? (
          <div className="text-center text-slate-500 py-20">No images uploaded yet.</div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-[180px]">
            {images.map((img, i) => {
              // Create a masonry look by varying sizes based on index
              const isWide = i % 5 === 0;
              const isTall = i % 7 === 0 && !isWide;

              return (
                <motion.div
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: (i % 10) * 0.06 }}
                  className={`gallery-item relative cursor-pointer rounded-2xl overflow-hidden bg-slate-200
                    ${isWide ? "col-span-2" : ""}
                    ${isTall ? "row-span-2" : ""}
                  `}
                  onClick={() => setSelected(img)}
                >
                  <img
                    src={API_BASE + img.image_url}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />

                  {/* Hover overlay */}
                  <div className="gallery-overlay absolute inset-0 bg-school-darkblue/70 opacity-0 hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                    <ZoomIn size={24} className="text-white" />
                    <p className="text-white text-xs font-semibold text-center px-4">{img.title}</p>
                    <span className="text-gold-400 text-[10px] uppercase font-bold tracking-wider">{img.category}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-black rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={API_BASE + selected.image_url}
              alt={selected.title}
              className="max-w-full max-h-[90vh] object-contain"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 pt-20 pointer-events-none">
              <h3 className="text-white text-xl font-bold">{selected.title}</h3>
              <p className="text-gold-400 text-sm font-semibold">{selected.category}</p>
            </div>
            
            <button
              className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-school-blue transition-colors"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
          </motion.div>
        </div>
      )}
    </section>
  );
}

import React, { useState } from 'react';
import { Heart, Instagram, ArrowRight, X } from 'lucide-react';
import { INSPIRATION_TILES } from '../data/studioData';
import { InspirationTile } from '../types';

export const InspirationGallery: React.FC = () => {
  const [activeTile, setActiveTile] = useState<InspirationTile | null>(null);
  const [tiles, setTiles] = useState(INSPIRATION_TILES);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTiles((prev) =>
      prev.map((tile) => (tile.id === id ? { ...tile, likes: tile.likes + 1 } : tile))
    );
  };

  return (
    <section className="py-24 md:py-32 bg-[#F5F2EC] text-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-[#E0D8C8] pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-[11px] font-sans uppercase tracking-[0.25em] text-[#C5A059] mb-3">
              <Instagram className="w-3.5 h-3.5" />
              <span>@MAISON.ATELIER.STUDIO</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A]">
              Follow Our Work
            </h2>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col items-start md:items-end space-y-2">
            <p className="font-sans text-stone-600 text-sm font-light max-w-md">
              Behind the scenes, material stories, completed spaces, and design inspiration.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-medium uppercase tracking-[0.15em] text-[#C5A059] hover:text-[#1A1A1A] transition-colors"
            >
              <span>Follow Us on Instagram</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {tiles.map((tile) => (
            <div
              key={tile.id}
              onClick={() => setActiveTile(tile)}
              className="group cursor-pointer relative aspect-square overflow-hidden bg-[#141312] border border-[#E0D8C8]"
            >
              <img
                src={tile.image}
                alt={tile.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-between text-white">
                <span className="text-[9px] uppercase tracking-widest font-sans text-[#E8D1A7]">
                  {tile.category}
                </span>

                <div>
                  <p className="text-xs font-serif font-light line-clamp-2">{tile.title}</p>
                  <button
                    onClick={(e) => handleLike(tile.id, e)}
                    className="mt-2 flex items-center space-x-1 text-[10px] font-sans text-stone-300 hover:text-[#C5A059]"
                  >
                    <Heart className="w-3 h-3 fill-current text-[#C5A059]" />
                    <span>{tile.likes}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeTile && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] max-w-xl w-full p-6 relative border border-[#E8E2D5] shadow-2xl">
            <button
              onClick={() => setActiveTile(null)}
              className="absolute top-4 right-4 p-2 text-stone-500 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-square w-full overflow-hidden mb-4 bg-black">
              <img
                src={activeTile.image}
                alt={activeTile.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <span className="text-[10px] uppercase tracking-widest text-[#C5A059]">
              {activeTile.category}
            </span>
              <h4 className="font-serif text-xl text-[#1A1A1A] mt-1 mb-2">{activeTile.title}</h4>
            <div className="flex items-center justify-between text-xs text-stone-500 pt-3 border-t border-[#E8E2D5]">
              <span>Instagram Story Highlight</span>
              <span className="flex items-center space-x-1">
                <Heart className="w-3.5 h-3.5 fill-current text-[#C5A059]" />
                <span>{activeTile.likes} Likes</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

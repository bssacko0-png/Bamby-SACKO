/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Filter, Grid, Aperture, Eye, ArrowUpRight, Sparkles } from "lucide-react";
import { BAMBY_DESIGNS } from "../data";
import { CreativeType } from "../types";

interface GalleryCard {
  id: string;
  title: string;
  imageUrl: string;
  tags: string[];
  category: "mode" | "art" | "inspiration" | "tenue" | "sculpture";
  shootDate: string;
  location: string;
  photographer: string;
  quote: string;
  description: string;
  specifications: string[];
}

const GALLERY_ITEMS: GalleryCard[] = [
  ...BAMBY_DESIGNS.map(d => ({
    id: `main-${d.id}`,
    title: d.title,
    imageUrl: d.imageUrl,
    tags: [d.type.toLowerCase(), "inspiration", d.type === CreativeType.OUTFIT ? "tenue" : "art", "mode"],
    category: (d.type === CreativeType.OUTFIT ? "tenue" : "art") as any,
    shootDate: `${d.releaseYear}-03-12`,
    location: "Studio Place Vendôm, Paris",
    photographer: "Jean-Pierre Laurent",
    quote: d.inspiration.split(".")[0] + ".",
    description: d.description,
    specifications: d.materials
  })),
  {
    id: "g-1",
    title: "Silhouettes Floues dans la Brume",
    imageUrl: "https://res.cloudinary.com/daockp8xq/image/upload/v1779437915/Gemini_Generated_Image_gkjinngkjinngkji_1_v1wfcn.png",
    tags: ["mode", "inspiration", "tenue"],
    category: "inspiration",
    shootDate: "2026-02-14",
    location: "Atelier Bamby, Paris",
    photographer: "Bamby Sacko",
    quote: "Le drapé d'un vêtement ne doit jamais s'arrêter de respirer.",
    description: "Une pièce d'étude textile jouant sur la diffraction lumineuse des organzas fins. Conçu pour tester la réaction du plissé face aux flashs continus des défilés photographiques.",
    specifications: ["Mousseline de soie plissée au soleil", "Fils de laiton", "Résine rigide"]
  },
  {
    id: "g-2",
    title: "Le Kintsugi Minéral",
    imageUrl: "https://res.cloudinary.com/daockp8xq/image/upload/v1779437313/art_4_xuzfly.png",
    tags: ["art", "inspiration", "sculpture"],
    category: "art",
    shootDate: "2026-01-20",
    location: "Art Basel, Miami",
    photographer: "Hana Takahashi",
    quote: "Fendre sans diviser. Réparer en sublimant l'or.",
    description: "Étude d'inclusions de poudres minérales et de feuilles d'or craquelées. C'est le support visuel ayant permis d'imaginer le tissage de la collection Symphonie Organique.",
    specifications: ["Bande de toile de lin", "Ocre noire issue de carrières françaises", "Or 24 carats"]
  },
  {
    id: "g-3",
    title: "L'Aura Outremer",
    imageUrl: "https://res.cloudinary.com/daockp8xq/image/upload/v1779438311/Gemini_Generated_Image_c1ok5lc1ok5lc1ok_vwv2bw.png",
    tags: ["mode", "art", "tenue"],
    category: "mode",
    shootDate: "2026-04-05",
    location: "Grand Palais, Paris",
    photographer: "Sacha van der Werf",
    quote: "Une robe céleste qui aspire l'éclairage de rampe.",
    description: "Look de fermeture à silhouettes majestueuses. L'organza bleu nuit réagit magnifiquement aux flux de d'éclairage stroboscopiques des grands podiums.",
    specifications: ["Micro-trame de fibre de carbone", "Tulle bleu nuit", "Fil d'argent"]
  },
  {
    id: "g-4",
    title: "Genèse de la Trame",
    imageUrl: "https://res.cloudinary.com/daockp8xq/image/upload/v1779437312/art_bwb4zm.png",
    tags: ["art", "sculpture", "inspiration"],
    category: "sculpture",
    shootDate: "2025-11-18",
    location: "MOMA, New York",
    photographer: "Arthur Sterling",
    quote: "Sculpter l'ombre pour magnifier la lumière traversante.",
    description: "Installation textile autoportante servant de manifeste esthétique de d'Atelier. Le lin est traité puis découpé pour étudier les ombres portées.",
    specifications: ["Plexiglas opalin", "Toile jacquard évidée main", "Châssis acier"]
  }
];

// Flat lists of all available tags derived automatically for filtering
const ALL_TAGS = ["tous", "mode", "art", "inspiration", "tenue", "sculpture"];

export default function InteractiveGallery() {
  const [selectedTag, setSelectedTag] = useState("tous");
  const [activeItem, setActiveItem] = useState<GalleryCard | null>(null);

  const filteredItems = selectedTag === "tous" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(it => it.tags.includes(selectedTag));

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#f5f5f5] py-12 px-6 max-w-7xl mx-auto w-full space-y-12" id="interactive-gallery-section">
      
      {/* Page Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-white/10 items-end">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-amber-500 rounded-full"></span>
            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold">
              Espace Visuel Interactif
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">La Galerie d'Inspirations</h1>
          <p className="text-neutral-400 text-sm max-w-2xl font-light leading-relaxed">
            Un regard intime sur les moodboards, les séances de shooting et le travail préparatoire de Bamby Sacko. Filtrez par tags pour explorer les ponts entre art contemporain, sculpture matérielle et mode de défilé.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end gap-3 font-mono text-[10px]">
          <div className="border border-white/10 px-4 py-3 bg-[#0f0f0f] rounded flex items-center gap-2">
            <Aperture size={12} className="text-amber-500 animate-spin" />
            <span className="text-neutral-300">EXPOSITION VIRTUELLE PARTICIPATIVE</span>
          </div>
        </div>
      </div>

      {/* FILTER BUTTONS & METADATA FEED */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/5">
        <div className="flex flex-wrap items-center gap-2" id="gallery-filter-buttons">
          <div className="text-[10px] uppercase font-mono text-neutral-500 mr-2 flex items-center gap-1.5 font-bold">
            <Filter size={11} className="text-neutral-500" />
            <span>Filtrer par :</span>
          </div>
          {ALL_TAGS.map(t => {
            const isSelected = selectedTag === t;
            return (
              <button
                key={t}
                onClick={() => setSelectedTag(t)}
                className={`px-3 py-1.5 text-[10px] font-mono tracking-widest uppercase rounded-md transition-all ${
                  isSelected 
                    ? "bg-amber-500 text-black font-semibold" 
                    : "bg-white/5 text-neutral-400 hover:text-white hover:bg-white/10"
                }`}
              >
                #{t}
              </button>
            );
          })}
        </div>
        <div className="text-[10px] font-mono text-neutral-500 flex items-center gap-2">
          <span>ŒUVRES VISIBLES :</span>
          <span className="text-white font-bold">{filteredItems.length}</span>
          <span>/</span>
          <span>{GALLERY_ITEMS.length}</span>
        </div>
      </div>

      {/* GALLERY INTERACTIVE BENTO GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="gallery-cards-grid">
        {filteredItems.map(item => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="group relative bg-[#0d0d0d] border border-white/5 rounded-sm overflow-hidden cursor-pointer hover:border-white/20 transition-all duration-500 flex flex-col justify-between"
            id={`gallery-item-card-${item.id}`}
          >
            {/* Visual preview */}
            <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 group-hover:brightness-95 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 transition-opacity" />
              
              <div className="absolute top-3 right-3 flex flex-wrap gap-1">
                {item.tags.map(t => (
                  <span key={t} className="bg-black/80 backdrop-blur-sm text-[8px] font-mono font-bold uppercase tracking-wider text-amber-500 px-1.5 py-0.5 border border-white/10 rounded-sm">
                    {t}
                  </span>
                ))}
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[8px] font-mono text-amber-500 uppercase tracking-widest block mb-1">
                  {item.category} / {item.shootDate.substring(0, 4)}
                </span>
                <h3 className="font-serif text-lg text-white font-semibold leading-tight group-hover:text-amber-500 transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Action overlay display */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 backdrop-blur-[2px] transition-all duration-300">
                <div className="bg-[#111] border border-white/10 px-4 py-2.5 rounded flex items-center gap-2 text-white font-mono text-[9px] uppercase tracking-widest shadow-2xl">
                  <Eye size={12} className="text-amber-500" />
                  <span>Analyser l'Œuvre</span>
                </div>
              </div>
            </div>

            {/* Brief Spec Footer */}
            <div className="p-4 bg-black border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-neutral-400">
              <span className="truncate max-w-[180px]">Location: {item.location}</span>
              <ArrowUpRight size={14} className="text-neutral-600 group-hover:text-amber-500 transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* DETAILED INTERACTIVE POPUP / SIDEBAR */}
      {activeItem && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-6" id="gallery-detail-lightbox">
          <div className="bg-[#0c0c0c] border border-white/10 rounded-sm max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative grid grid-cols-1 lg:grid-cols-12">
            
            {/* Close action */}
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 bg-black/80 border border-white/10 text-white rounded-full p-2 hover:bg-white hover:text-black transition-colors z-10 cursor-pointer"
            >
              <X size={15} />
            </button>

            {/* Image panel */}
            <div className="lg:col-span-6 bg-neutral-900 aspect-[4/5] lg:aspect-auto lg:h-[75vh] relative overflow-hidden">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest block font-bold">
                  PHOTOGRAPHIE OFFICIELLE D'ATELIER
                </span>
                <h2 className="font-serif text-2xl text-white font-black mt-1">« {activeItem.title} »</h2>
                <p className="text-[10px] text-neutral-400 font-mono mt-1">Par {activeItem.photographer}</p>
              </div>
            </div>

            {/* Narrative specifications panel */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-8 overflow-y-auto">
              <div>
                <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest tracking-[0.2em] font-bold block mb-2">
                  Détails & Conceptions Artistiques
                </span>
                <div className="h-px bg-white/10 w-16 mb-6" />

                <div className="space-y-4">
                  <div className="p-4 bg-white/[0.02] border-l border-amber-500 text-xs text-neutral-300 italic font-serif leading-relaxed">
                    "{activeItem.quote}"
                  </div>

                  <p className="text-neutral-400 text-xs font-sans leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <h4 className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest block font-bold">
                    Éléments de Structure :
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeItem.specifications.map(spec => (
                      <span key={spec} className="bg-white/5 border border-white/5 text-neutral-300 text-[10px] font-mono px-2.5 py-1 rounded-sm">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Shoot metadata details */}
              <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="grid grid-cols-2 gap-4 text-[10px] font-mono">
                  <div>
                    <span className="text-neutral-500 block uppercase">CADRE SPATIAL</span>
                    <span className="text-white mt-0.5 block">{activeItem.location}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 block uppercase">CHRONOGRAMME</span>
                    <span className="text-white mt-0.5 block">{activeItem.shootDate}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {activeItem.tags.map(t => (
                    <span key={t} className="bg-amber-500/10 text-amber-500 text-[9px] font-mono uppercase px-2 py-0.5 rounded-sm">
                      #{t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveItem(null)}
                  className="w-full bg-white hover:bg-amber-500 text-black font-semibold font-mono text-[10px] uppercase tracking-wider py-3 rounded-sm transition-colors text-center"
                >
                  Fermer la vue d'Atelier
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

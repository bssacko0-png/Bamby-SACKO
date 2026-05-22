/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BAMBY_DESIGNS } from "../data";
import { ArrowRight, Sparkles, Paintbrush, Award, Compass } from "lucide-react";

interface EditorialLandingProps {
  setCurrentTab: (tab: string) => void;
  onSelectDesign: (id: string) => void;
}

export default function EditorialLanding({ setCurrentTab, onSelectDesign }: EditorialLandingProps) {
  return (
    <div className="bg-[#0a0a0a] text-[#f5f5f5]" id="editorial-landing-page">
      {/* Manifesto Section / Hero */}
      <section className="border-b border-white/10 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Main Hero Copy - Left Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-10 border-r border-white/10 relative">
            <div className="inline-flex items-center gap-2">
              <span className="h-[1px] w-6 bg-amber-500"></span>
              <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold">
                L'Art Rencontre la Haute Couture
              </span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl tracking-tight leading-[0.95] text-white">
              Où l'art se fait <br />
              <span className="font-serif italic text-amber-500 block font-normal pt-2">outfit sublime</span>
              <span className="text-sm font-mono tracking-[0.4em] uppercase block py-4 text-neutral-500">et la mode devient</span>
              <span className="font-sans font-bold tracking-tighter uppercase text-white">sculpture de vie.</span>
            </h1>

            <p className="text-neutral-400 text-sm sm:text-base max-w-xl leading-relaxed font-light">
              Bonjour, je m'appelle <strong className="text-white font-medium">Bamby Sacko</strong>, étudiante en marketing digital et passionnée insatiable par l’univers de la mode et de l’art. À travers cet atelier numérique, je fusionne ces deux mondes pour concevoir des prototypes d'exception destinés aux prestigieuses maisons de luxe mondiales pour sublimer les top-modèles.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => setCurrentTab("atelier")}
                id="hero-cta-collection"
                className="bg-white hover:bg-amber-500 text-black font-mono text-[11px] font-bold uppercase tracking-[0.25em] px-8 py-4 rounded-sm transition-colors duration-300 flex items-center gap-3 group"
              >
                <span>Explorer la Collection</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => setCurrentTab("co-creation")}
                id="hero-cta-room"
                className="border border-white/20 hover:border-amber-500 hover:text-white text-neutral-300 font-mono text-[11px] uppercase tracking-[0.25em] px-6 py-4 rounded-sm transition-colors duration-300 bg-transparent"
              >
                IA Studio Alignement
              </button>
            </div>
          </div>

          {/* Majestic Hero Image - Right Column */}
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-[#0d0d0d]">
            <div className="aspect-[4/5] bg-neutral-900 rounded-sm overflow-hidden border border-white/10 shadow-2xl group relative">
              <img
                src="https://res.cloudinary.com/daockp8xq/image/upload/v1779437915/Gemini_Generated_Image_gkjinngkjinngkji_1_v1wfcn.png"
                alt="Rupture Sculpturale Couture Concept"
                className="w-full h-full object-cover transition-transform duration-1000 scale-100 group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-6 text-white flex flex-col justify-end">
                <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] mb-1 font-semibold">Lookbook Signature</span>
                <span className="font-serif text-lg tracking-wide font-medium">Concept No. 01 — Rupture Sculpturale</span>
                <p className="font-mono text-[8px] text-neutral-400 tracking-[0.1em] mt-1 uppercase">Slick Gaze & Carbon Shell Frame</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Statement Section */}
      <section className="py-24 px-6 border-b border-white/10 bg-[#0d0d0d] relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold block">Architecture d'Acquisition</span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white leading-tight">
                La Propriété Intellectuelle de la <br />
                <span className="italic font-normal text-amber-500">Haute Couture</span>
              </h2>
            </div>
            
            <div className="lg:col-span-7">
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed font-light">
                Plutôt que d'alimenter la cadence infernale de la production de masse, Atelier Bamby propose un canal exclusif de vente de concepts artistiques et de patrons numériques de haute couture. Les Directeurs Artistiques des maisons de luxe acquièrent les droits de fabrication d'outfits d'exception, méticuleusement pensés pour capter le flash des photographes sur les silhouettes de la nouvelle ère de top-modèles.
              </p>
            </div>
          </div>

          {/* Three core pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-white/10">
            {/* Card 1 */}
            <div className="p-8 lg:p-12 border-b md:border-b-0 md:border-r border-white/10 space-y-6 hover:bg-white/[0.02] transition-colors duration-300">
              <div className="h-12 w-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mb-6">
                <Paintbrush size={20} />
              </div>
              <h3 className="font-serif text-xl text-white font-medium">Une Fusion Organique</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                Chaque pli, chaque drapé de tissu prend sa source au cœur même d'œuvres d'art plastiques contemporaines ou d'installations de galeries. La top-modèle devient tableau vivant, le drapé devient structure sculpturale.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 lg:p-12 border-b md:border-b-0 md:border-r border-white/10 space-y-6 hover:bg-white/[0.02] transition-colors duration-300">
              <div className="h-12 w-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mb-6">
                <Award size={20} />
              </div>
              <h3 className="font-serif text-xl text-white font-medium">Créé pour l'Élite des Podiums</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                Parce que les top-modèles (Bella Hadid, Anok Yai etc.) réinventent l'atmosphère du vêtement, mes silhouettes intègrent des structures cinétiques adaptées à des marches dramatiques, sublimant la théâtralité des défilés.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 lg:p-12 space-y-6 hover:bg-white/[0.02] transition-colors duration-300">
              <div className="h-12 w-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 mb-6 font-semibold">
                <Sparkles size={20} />
              </div>
              <h3 className="font-serif text-xl text-white font-medium">Stratégie & Marketing Digital</h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-light">
                La couture ne s'arrête pas au patron physique. Grâce à mes études en marketing digital, chaque transaction d'acquisition intègre un dossier d'activation multimédia et des guides d'amplification d'aura virale internationale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Gallery Preview */}
      <section className="py-24 px-6 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-3">
              <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold block">Galerie Haute Couture</span>
              <h2 className="font-serif text-3xl sm:text-5xl text-white leading-tight">Capsules d'Élite & Ateliers</h2>
            </div>
            <button
              onClick={() => setCurrentTab("atelier")}
              className="font-mono text-[10px] uppercase tracking-[0.25em] text-amber-500 hover:text-white flex items-center gap-2 transition-colors self-start md:self-auto group"
            >
              <span>Voir tout l'Atelier</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Grid Layout of the 4 Provided Elegant Masterpieces */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BAMBY_DESIGNS.map((design, idx) => (
              <div
                key={design.id}
                onClick={() => onSelectDesign(design.id)}
                className="group cursor-pointer space-y-4 bg-[#0d0d0d] p-5 border border-white/5 rounded-sm hover:border-amber-500/50 transition-all duration-300 shadow-lg"
                id={`design-card-preview-${design.id}`}
              >
                <div className="aspect-[3/4] overflow-hidden rounded-sm bg-neutral-900 relative">
                  <img
                    src={design.imageUrl}
                    alt={design.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-sm text-[8px] font-mono tracking-widest uppercase text-amber-500 border border-white/10">
                    N° 0{idx + 1}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-base tracking-wide font-medium text-white group-hover:text-amber-500 transition-colors">
                      {design.title}
                    </h3>
                    <span className="font-mono text-[9px] text-amber-500/80 bg-amber-500/10 px-2 py-0.5 rounded-sm uppercase tracking-wider">{design.type}</span>
                  </div>

                  <p className="text-neutral-400 text-xs line-clamp-2 h-8 font-light">
                    {design.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] font-mono">
                  <span className="text-neutral-500 uppercase tracking-widest">Offre Initiale</span>
                  <span className="text-amber-500 font-semibold uppercase">{design.acquisitionTiers[0].price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Bamby section - Personal Narrative & Passion */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Pictures collage - Left Column */}
        <div className="lg:col-span-5 grid grid-cols-12 gap-4 relative">
          <div className="absolute inset-0 bg-amber-500/5 blur-[80px] rounded-full pointer-events-none" />
          
          <div className="col-span-8 rounded-sm overflow-hidden border border-white/10 shadow-xl aspect-[3/4]">
            <img
              src="https://res.cloudinary.com/daockp8xq/image/upload/v1779437313/art_4_xuzfly.png"
              alt="Art texture gold paint"
              className="w-full h-full object-cover filter saturate-75 hover:saturate-100 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="col-span-4 rounded-sm overflow-hidden border border-white/10 shadow-xl aspect-square self-end mb-6">
            <img
              src="https://res.cloudinary.com/daockp8xq/image/upload/v1779437312/art_bwb4zm.png"
              alt="Pure texture abstract"
              className="w-full h-full object-cover filter saturate-75 hover:saturate-100 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="col-span-12 rounded-sm overflow-hidden border border-white/10 shadow-2xl aspect-[16/10] mt-1">
            <img
              src="https://res.cloudinary.com/daockp8xq/image/upload/v1779438311/Gemini_Generated_Image_c1ok5lc1ok5lc1ok_vwv2bw.png"
              alt="Atmospheric dress"
              className="w-full h-full object-cover filter saturate-75 hover:saturate-100 transition-all duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Vision details - Right Column */}
        <div className="lg:col-span-7 space-y-8">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold block">La Créatrice</span>
          <h2 className="font-serif text-3xl sm:text-5xl text-white leading-tight">
            La mode et l’art alimentent ma créativité <span className="italic font-normal text-amber-500">au quotidien.</span>
          </h2>
          
          <div className="space-y-4 text-neutral-400 text-sm leading-relaxed font-light">
            <p>
              Pour moi, un outfit n'est pas qu'un assemblage de tissu cousu pour une utilité purement terrestre. C'est une tribune d'expression spatiale et émotionnelle. En m'inspirant d'art contemporain, des craquelures géométriques de la cire de cachet, ou de textures minérales dorées, j'imagine des ponts invisibles entre le tableau tridimensionnel et la démarche scénique de la top-modèle.
            </p>
            <p>
              Ce digital showroom invite l'univers du luxe à s'associer à une vision transversale de l'art textile pour dessiner la pièce phare d'une collection Runway d'envergure internationale.
            </p>
          </div>

          <div className="bg-white/5 border-l-2 border-amber-500 p-6 rounded-r-md font-serif italic text-neutral-300 text-sm sm:text-base leading-relaxed">
            "Je veux que lorsqu'un mannequin s'avance sur le podium d'une maison prestigieuse comme Schiaparelli, Dior ou Margiela, vêtue d'un rêve conçu par mon Atelier, les spectateurs ne fassent pas seulement l'évaluation d'un habit, mais fassent l'expérience d'un tableau prenant vie sous leurs yeux."
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-white/5">
            <div className="h-12 w-12 bg-amber-500 text-black rounded-full flex items-center justify-center font-bold text-lg font-serif">
              B
            </div>
            <div>
              <h4 className="font-serif text-base font-semibold text-white">Bamby Sacko</h4>
              <p className="font-mono text-[9.5px] text-neutral-400 tracking-wider uppercase">Créatrice & Étudiante en Marketing Digital</p>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic CTA Banner */}
      <section className="bg-[#0d0d0d] py-20 px-6 border-y border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[350px] h-[350px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center space-y-8 relative">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold block">Co-conception Technologique</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white">
            Prêt à façonner une collaboration Runway ?
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-xl mx-auto font-light leading-relaxed">
            Utilisez notre puissant outil de co-création assisté par l'IA Gemini. Saisissez le thème de défilé de votre choix et laissez l'intelligence artificielle adapter instantanément mon univers créatif à l'héritage d'une maison célèbre.
          </p>
          <button
            onClick={() => setCurrentTab("co-creation")}
            id="panel-cta-ai"
            className="bg-white hover:bg-amber-500 text-black font-mono text-[11px] font-bold uppercase tracking-[0.25em] px-8 py-4 transition-colors duration-300 rounded-sm shadow-xl inline-flex items-center gap-3"
          >
            <Sparkles size={13} className="text-black" />
            <span>Initier la Co-Création IA</span>
          </button>
        </div>
      </section>
    </div>
  );
}

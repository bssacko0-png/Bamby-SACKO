/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, PenTool, Sparkles, Send, FileSignature, MessageSquare, Award, Clock } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  introduction: string;
  content: string;
  author: string;
}

const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "Le Drapé Brutaliste : Sculpter le corps sans l'emprisonner",
    category: "Technique & Volume",
    date: "2026-05-18",
    readTime: "6 min de lecture",
    introduction: "Pourquoi l'architecture doit cesser d'être immobile. Réflexions sur l'intégration des métaux rigides et des fibres de carbone dans la haute couture parisienne.",
    content: "Dans mon travail à l'Atelier, je refuse de séparer le vêtement de la sculpture. Trop souvent, la mode s’est contentée d’habiller par-dessus le corps, oubliant que l'espace physique créé autour d'un mouvement est lui-même une œuvre plastique. Le drapé brutaliste est ma réponse à Constantin Brâncuși : insuffler la géométrie franche et le déséquilibre calculé de la matière lourde dans le ballet mouvant de la marche. En mariant le fil de laiton poli à la mousseline de soie éthérée, nous n'habillons pas le modèle, nous érigeons un monument suspendu, réinventé à chaque foulée.",
    author: "Bamby Sacko"
  },
  {
    id: "post-2",
    title: "L'Héritage Minéral de la Haute Couture",
    category: "Inspiration",
    date: "2026-04-22",
    readTime: "8 min de lecture",
    introduction: "D'où proviennent nos teintes terrestres ? Enquête sur les carrières d'ocre naturelles françaises et le contraste philosophique de la feuille d'or fin.",
    content: "Il y a une noblesse infinie dans la blessure apparente. C'est le sens de ma recherche thématique sur la Symphonie Organique. En appliquant de la feuille d’or brut de 24 carats sur de la toile de lin rugueuse froissée à l’ocre de Sienne, nous imitons le cycle d'érosion de la nature elle-même. Les fissures ne sont pas des erreurs ; elles sont le chemin par lequel la lumière s'échappe. Nos ateliers s'approvisionnent en ocres écologiquement responsables et travaillent en direct avec les tisseurs de lin d'Europe de l'Ouest, pour conserver cette dimension artisanale et tactile si précieuse.",
    author: "Bamby Sacko"
  },
  {
    id: "post-3",
    title: "La Couture Technologique : Gemini au service de l'Atelier",
    category: "Futurisme & IA",
    date: "2026-05-02",
    readTime: "5 min de lecture",
    introduction: "Comment les algorithmes de langage et d'alignement thématique enrichissent les dossiers de co-création pour les directeurs artistiques.",
    content: "L'intelligence artificielle n'a pas de mains pour coudre, elle n'a pas l'œil pour évaluer la fluidité d'un drapé sous un projecteur. Pourtant, elle est devenue une partenaire incomparable dans nos exercices de calibration thématique. En utilisant Gemini pour structurer les analyses comparatives de styles avec les grandes maisons de luxe, nous accélérons le dialogue. C'est une passerelle linguistique reliant nos prototypes sauvages à la rigueur de marques historiques comme Schiaparelli ou Alexander McQueen. Nous combinons l'algorithme et le point de surjet d'or pour forger une couture d'avant-garde.",
    author: "Bamby Sacko"
  }
];

export default function MaVision() {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Réflexion");
  const [newContent, setNewContent] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handlePublishReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) return;

    const newPost: BlogPost = {
      id: `custom-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      date: new Date().toISOString().substring(0, 10),
      readTime: "3 min de lecture",
      introduction: newContent.split(".").slice(0, 2).join(".") + "...",
      content: newContent,
      author: "Visiteur Inspiré — Liaison Atelier"
    };

    setPosts([newPost, ...posts]);
    setNewTitle("");
    setNewContent("");
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#f5f5f5] py-12 px-6 max-w-7xl mx-auto w-full space-y-16" id="ma-vision-section">
      
      {/* Editorial Title */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-white/10 items-end">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-amber-500 rounded-full"></span>
            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold">
              Manifeste Artistique & Carnet Digital
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">Ma Vision</h1>
          <p className="text-neutral-400 text-sm max-w-2xl font-light leading-relaxed">
            Bamby Sacko livre ses pensées sur le dialogue permanent entre la mode, la sculpture spatiale et l'histoire des matières. Explorez les publications ou consignez votre propre réflexion.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end gap-3 font-mono text-[10px]">
          <div className="border border-white/10 px-4 py-2 bg-[#0d0d0d] rounded">
            <span className="text-neutral-500 block">MANUSCRIT</span>
            <span className="text-white font-semibold uppercase">SÉRIE PARIS 2026</span>
          </div>
        </div>
      </div>

      {/* BAMBY INTRODUCTORY MANIFESTO SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="bamby-intro-manifesto">
        <div className="lg:col-span-5 relative">
          <div className="aspect-[4/5] rounded-sm overflow-hidden border border-white/10 bg-neutral-900 group">
            <img 
              src="https://res.cloudinary.com/daockp8xq/image/upload/v1779437915/Gemini_Generated_Image_gkjinngkjinngkji_1_v1wfcn.png" 
              alt="Bamby Sacko Portrait" 
              className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 group-hover:scale-105 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-6">
              <span className="font-mono text-[8px] text-amber-500 uppercase tracking-widest font-bold">PORTRAIT DE CRÉATRICE</span>
              <h3 className="font-serif text-2xl text-white font-bold mt-1">Bamby Sacko</h3>
              <p className="text-xs text-neutral-400 font-mono">Fondatrice de d'Atelier Couture d'Art digital, Paris</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 font-sans">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest font-bold block">
            L'Interconnexion Suprême de l'Art et du Vêtement
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white italic tracking-tight leading-tight">
            « Pour moi, la couture se doit de transcender l'usage simple du tissu. C'est une architecture vivante. »
          </h2>
          <p className="text-neutral-300 text-sm leading-relaxed font-light">
            Mon voyage créatif a débuté par une fascination viscérale pour les volumes asymétriques et la géométrie brute des reliefs volcaniques. Ma passion pour la mode ne naît pas des tendances ou des cycles de saisons commerciales ; elle émerge de l'art souverain, de la sculpture organique qui dialogue de près avec la fragilité et la mouvance du corps humain.
          </p>
          <p className="text-neutral-400 text-sm leading-relaxed font-light">
            En tant que designer, ma vision est d'unir des armatures impitoyables en fibre de carbone à des drapés de soie de mure de manière naturelle, presque sauvage. C'est une confrontation physique de matières nobles et rudes. Ce site internet est un espace où l'IA s'associe à l'atelier d'art pour prouver que la mode contemporaine n'est pas uniquement esthétique : elle est une expression philosophique majeure de l'époque du luxe éco-responsable et immersif.
          </p>

          <div className="flex gap-4 pt-4 border-t border-white/10 text-xs font-mono text-neutral-500">
            <div>
              <span className="text-amber-500 block font-semibold text-sm font-serif italic">Bamby Sacko</span>
              <span>PARIS / MILAN</span>
            </div>
          </div>
        </div>
      </div>

      {/* EDITORIAL BLOG LIST SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Side: Blog posts index */}
        <div className="lg:col-span-8 space-y-8">
          <h3 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest font-bold pb-2 border-b border-white/10 flex items-center gap-2">
            <BookOpen size={13} className="text-amber-500" />
            <span>Articles de Blog & Carnets d'Atelier (Bamby's Logs)</span>
          </h3>

          <div className="space-y-6">
            {posts.map(post => (
              <div
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="bg-[#0d0d0d] border border-white/5 p-6 rounded-sm cursor-pointer hover:border-white/20 hover:bg-[#111] transition-all duration-300 space-y-4"
                id={`blog-post-card-${post.id}`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-sm uppercase tracking-wider">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-neutral-500">
                    <span className="flex items-center gap-1">
                      <Clock size={10} />
                      {post.readTime}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-xl sm:text-2xl text-white font-semibold hover:text-amber-500 transition-colors">
                    {post.title}
                  </h4>
                  <p className="text-xs text-neutral-400 font-sans font-light leading-relaxed">
                    {post.introduction}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-neutral-500 pt-3 border-t border-white/[0.03]">
                  <span>Par : <strong className="text-amber-500">{post.author}</strong></span>
                  <span className="text-white hover:text-amber-500 underline uppercase tracking-widest text-[9px]">Lire l'article &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Simple creative interaction form */}
        <div className="lg:col-span-4 bg-[#0d0d0d] border border-white/10 p-6 rounded-sm space-y-6">
          <div className="border-b border-white/10 pb-3 space-y-1">
            <h3 className="font-serif text-lg text-white font-semibold flex items-center gap-2">
              <PenTool size={16} className="text-amber-500" />
              Consigner une Réflexion
            </h3>
            <p className="text-neutral-500 text-[10px] font-mono">PARTICIPEZ AU MANIFESTE DE L'ATELIER</p>
          </div>

          <form onSubmit={handlePublishReflection} className="space-y-4 text-xs font-sans">
            <div className="space-y-1.5">
              <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">TITRE DE VOTRE RÉFLEXION :</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                placeholder="e.g. L'impact de la matière sur la cinétique"
                className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-sans">CATÉGORIE :</label>
              <select
                value={newCategory}
                onChange={e => setNewCategory(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
              >
                <option value="Réflexion">Réflexion d'Artiste</option>
                <option value="Technique">Notice de Couture</option>
                <option value="Héritage">Matières & Héritage</option>
                <option value="Futurisme">Futurisme & IA</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">CORPS DE VOTRE MANIFESTE :</label>
              <textarea
                required
                value={newContent}
                onChange={e => setNewContent(e.target.value)}
                placeholder="Rédigez votre réflexion sur la relation symbiotique de l'art et de l'habit..."
                className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs h-32 resize-none focus:outline-none focus:border-amber-500"
              />
            </div>

            {submitSuccess && (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-3 rounded-sm text-[11px] font-sans leading-relaxed">
                ✓ Votre réflexion esthétique a bien été annexée au carnet de bord d'Atelier digital !
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#f5f5f5] hover:bg-amber-500 text-black font-semibold font-mono text-[10.5px] uppercase tracking-wider py-3.5 rounded transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send size={11} className="text-black" />
              <span>Publier sur d'Atelier</span>
            </button>
          </form>
        </div>

      </div>

      {/* DOCK DETAIL BLOG POST LIGHTBOX */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-6" id="blog-reading-lightbox">
          <div className="bg-[#0c0c0c] border border-white/10 rounded-sm max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 bg-white/5 border border-white/10 text-neutral-400 rounded-full p-2 hover:bg-white hover:text-black transition-all z-10 cursor-pointer"
            >
              &times;
            </button>

            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest font-bold block">
              {selectedPost.category} · {selectedPost.date}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold leading-tight">
              {selectedPost.title}
            </h2>

            <div className="font-sans text-neutral-400 text-xs sm:text-sm flex items-center gap-2 py-2 border-y border-white/5 font-mono">
              <span>Rédacteur : <strong className="text-white">{selectedPost.author}</strong></span>
              <span>•</span>
              <span className="text-amber-500">{selectedPost.readTime}</span>
            </div>

            <p className="text-white text-sm leading-relaxed font-sans first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:text-amber-500 first-letter:float-left first-letter:mr-2">
              {selectedPost.content}
            </p>

            <button
              onClick={() => setSelectedPost(null)}
              className="w-full bg-white hover:bg-amber-500 text-black font-semibold font-mono text-[10px] uppercase tracking-wider py-3 rounded-sm transition-colors text-center cursor-pointer"
            >
              Fermer la lecture d'Atelier
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

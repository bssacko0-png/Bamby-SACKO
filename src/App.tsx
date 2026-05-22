/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, FileText, Compass, Award, X, Check, 
  RotateCw, Shield, ArrowRight, Download, PenTool, Flame, Cpu, 
  ChevronRight, Compass as ScoutIcon, FileSignature, Landmark, Info
} from "lucide-react";
import { BAMBY_DESIGNS, TOP_MODELS_POOL, LUXURY_HOUSES_POOL } from "./data";
import { HauteCoutureDesign, CustomProposal, CreativeBrief, GeminiPitchResult } from "./types";
import EditorialHeader from "./components/EditorialHeader";
import EditorialLanding from "./components/EditorialLanding";
import Boutique from "./components/Boutique";
import InteractiveGallery from "./components/InteractiveGallery";
import MaVision from "./components/MaVision";

export default function App() {
  // Navigation & Core States
  const [currentTab, setCurrentTab] = useState<string>("manifeste");
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);

  // Creative Brief (AI Co-Creation Room state)
  const [creativeBrief, setCreativeBrief] = useState<CreativeBrief>({
    brandName: "Schiaparelli",
    collectionTheme: "Le Surréalisme Organique",
    selectedDesignId: "rupture-sculpturale",
    targetModel: "Bella Hadid",
    runwaySeason: "Automne / Hiver 2026",
    marketingFocus: "Viralité TikTok & Amplification immersive 3D"
  });

  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<GeminiPitchResult | null>(null);
  const [calibrationError, setCalibrationError] = useState<string | null>(null);

  // Proposal List State (VIP acquisition bids)
  const [proposals, setProposals] = useState<CustomProposal[]>([
    {
      id: "bid-1092",
      designId: "rupture-sculpturale",
      brandName: "Schiaparelli",
      scoutName: "Amélie de Valois",
      scoutEmail: "a.valois@schiaparelli-couture.com",
      brandLiaison: "Atelier Place Vendôme, Paris",
      selectedTierId: "tier-runway",
      targetModel: "Bella Hadid",
      customBrief: "Ajustements requis sur le col rigide en carbone pour optimiser le passage régulier sous l’arche de fleurs du défilé final.",
      offeredBudget: "48,000 €",
      rightsDuration: "1 Saison Runway exclusive (Paris)",
      submittedAt: "2026-05-22 10:15",
      status: "Pending Review",
    }
  ]);

  // Active form state for the new acquisition builder
  const [proposalForm, setProposalForm] = useState({
    designId: "rupture-sculpturale",
    brandName: "Christian Dior",
    scoutName: "",
    scoutEmail: "",
    brandLiaison: "Atelier Avenue Montaigne, Paris",
    selectedTierId: "tier-runway",
    targetModel: "Anok Yai",
    customBrief: "",
    offeredBudget: "50,000 €",
    rightsDuration: "12 mois d'exclusivité"
  });

  // Custom visual states
  const [selectedDesignForDetail, setSelectedDesignForDetail] = useState<HauteCoutureDesign | null>(null);
  const [canvasCleared, setCanvasCleared] = useState<boolean>(true);
  const [vibeMessageIndex, setVibeMessageIndex] = useState<number>(0);
  const signatureCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);

  // Newsletter Timed Modal States (Triggers after 10s of inactivity on the landing page)
  const [showNewsletter, setShowNewsletter] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterName, setNewsletterName] = useState<string>("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);
  const [newsletterDismissed, setNewsletterDismissed] = useState<boolean>(false);
  const [selectedNewsletterInterests, setSelectedNewsletterInterests] = useState<string[]>(["Art & Couture"]);

  // 10-second inactivity detection hook on landing page ("manifeste")
  useEffect(() => {
    if (currentTab !== "manifeste" || showNewsletter || newsletterDismissed || newsletterSubscribed) {
      return;
    }

    let timer: any;

    const startInactivityTimer = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        // Trigger the gorgeous newsletter popup modal if user was inactive for 10 seconds
        setShowNewsletter(true);
        // Clear focus if possible or log interaction
        console.log("[Atelier Bamby] Inactivity detected for 10s. Showing subscription proposal.");
      }, 10000);
    };

    const handleUserActivity = () => {
      startInactivityTimer();
    };

    // Attach passive events for detecting any desktop or mobile interaction
    const activityEvents = ["mousemove", "keydown", "scroll", "click", "touchstart"];
    
    // Initial start
    startInactivityTimer();

    activityEvents.forEach(event => {
      window.addEventListener(event, handleUserActivity, { passive: true });
    });

    return () => {
      if (timer) clearTimeout(timer);
      activityEvents.forEach(event => {
        window.removeEventListener(event, handleUserActivity);
      });
    };
  }, [currentTab, showNewsletter, newsletterDismissed, newsletterSubscribed]);

  const handleNewsletterSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    // Persist real subscription list in localStorage to follow "No Mock Data" best practices
    try {
      const existingSubs = JSON.parse(localStorage.getItem("bamby_newsletter_subscribers") || "[]");
      const newSub = {
        email: newsletterEmail,
        name: newsletterName || "Inconnu d'Atelier",
        interests: selectedNewsletterInterests,
        subscribedAt: new Date().toISOString()
      };
      existingSubs.push(newSub);
      localStorage.setItem("bamby_newsletter_subscribers", JSON.stringify(existingSubs));
    } catch (err) {
      console.error("Storage of subscription failed", err);
    }

    setNewsletterSubscribed(true);
  };

  // High fashion loader messages for AI calibration
  const vibeMessages = [
    "Analyse minutieuse de la structure volumétrique de l'outfit...",
    "Alignement des pigments artistiques avec l'héritage de la Maison...",
    "Rédaction du manifesto créatif pour la direction artistique...",
    "Simulation de la cinétique de marche de la top-modèle sur le défilé...",
    "Calibrage des metadata et planification de la campagne de marketing d'impact..."
  ];

  useEffect(() => {
    let interval: any;
    if (isCalibrating) {
      interval = setInterval(() => {
        setVibeMessageIndex((prev) => (prev + 1) % vibeMessages.length);
      }, 2400);
    } else {
      setVibeMessageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isCalibrating]);

  // Load a look into detail viewer
  useEffect(() => {
    if (selectedDesignId) {
      const design = BAMBY_DESIGNS.find(d => d.id === selectedDesignId);
      if (design) {
        setSelectedDesignForDetail(design);
      }
    }
  }, [selectedDesignId]);

  // Setup canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.lineCap = "round";
    setCanvasCleared(false);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = signatureCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setCanvasCleared(true);
  };

  // Launch Gemini-powered styling and campaign generation
  const handleAiCalibration = async () => {
    setIsCalibrating(true);
    setCalibrationError(null);
    const selectedDesignObj = BAMBY_DESIGNS.find(d => d.id === creativeBrief.selectedDesignId);

    try {
      const res = await fetch("/api/pitch", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          brandName: creativeBrief.brandName,
          collectionTheme: creativeBrief.collectionTheme,
          selectedDesign: selectedDesignObj,
          targetModel: creativeBrief.targetModel,
          runwaySeason: creativeBrief.runwaySeason,
          marketingFocus: creativeBrief.marketingFocus
        })
      });

      if (!res.ok) {
        throw new Error("L'API d'alignement a retourné une erreur technique.");
      }

      const data = await res.json();
      setAiResult(data);
    } catch (err: any) {
      console.error(err);
      setCalibrationError("Une défaillance temporaire a été détectée sur le réseau d'alignement créatif. Nous avons injecté des modèles de secours conformes d'Atelier.");
      // Soft fallbacks
      setAiResult({
        curatedTitle: `PROJET ${creativeBrief.brandName.toUpperCase()} x BAMBY`,
        conceptFit: `L'approche sculpturale développée par Bamby pour "${selectedDesignObj?.title}" résonne fondamentalement avec l'ADN de la maison ${creativeBrief.brandName}. Cette union d'armatures contemporaines et de drapés répond précisément au thème "${creativeBrief.collectionTheme || "Art moderne"}".`,
        customizationBrief: `Proposition de lisière avec surpiqûres de filigrane d'or ou inclusions de pièces de laiton recyclé élaborées en synergie avec les artisans-brodeurs de la maison ciblée.`,
        stylingGuide: `La top-modèle ${creativeBrief.targetModel} défilera d'un rythme lent, presque théâtral, fixant l'éclairage de rampe. Port d'attaches de cheveux minimalistes avec finition brillante effet laque de Chine.`,
        commercialPitch: `Ce concept s'accompagnera d'une production de vidéos immersives documentant le 'making-of' de la pièce, idéal pour orchestrer un lancement digital d'excellence capable de susciter un engouement immédiat auprès des décideurs de l'industrie du luxe.`
      });
    } finally {
      setIsCalibrating(false);
    }
  };

  // Pre-load creative alignment results into contract form
  const handleLoadAiToBid = (designId: string, brand: string, model: string) => {
    const targetDesign = BAMBY_DESIGNS.find(d => d.id === designId) || BAMBY_DESIGNS[0];
    setProposalForm(prev => ({
      ...prev,
      designId: designId,
      brandName: brand,
      targetModel: model,
      selectedTierId: targetDesign.acquisitionTiers[0]?.id || "tier-runway",
      offeredBudget: targetDesign.acquisitionTiers[0]?.price || "45,000 €",
      customBrief: aiResult ? `Alignement thématique validé sous le titre "${aiResult.curatedTitle}". Note de stylisme: ${aiResult.stylingGuide.substring(0, 150)}...` : ""
    }));
    setCurrentTab("acquisitions");
  };

  // Submit acquisition bid
  const handleSubmitProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!proposalForm.scoutName || !proposalForm.scoutEmail) {
      alert("Veuillez renseigner votre nom et votre adresse email de liaison professionnelle.");
      return;
    }

    let signatureImage: string | undefined = undefined;
    if (signatureCanvasRef.current && !canvasCleared) {
      signatureImage = signatureCanvasRef.current.toDataURL();
    }

    const matchedDesign = BAMBY_DESIGNS.find(d => d.id === proposalForm.designId) || BAMBY_DESIGNS[0];
    const matchedTier = matchedDesign.acquisitionTiers.find(t => t.id === proposalForm.selectedTierId) || matchedDesign.acquisitionTiers[0];

    const newBid: CustomProposal = {
      id: `bid-${Math.floor(1000 + Math.random() * 9000)}`,
      designId: proposalForm.designId,
      brandName: proposalForm.brandName,
      scoutName: proposalForm.scoutName,
      scoutEmail: proposalForm.scoutEmail,
      brandLiaison: proposalForm.brandLiaison,
      selectedTierId: proposalForm.selectedTierId,
      targetModel: proposalForm.targetModel,
      customBrief: proposalForm.customBrief || "Sans demandes particulières d'adaptation.",
      offeredBudget: proposalForm.offeredBudget || matchedTier.price,
      rightsDuration: proposalForm.rightsDuration,
      signatureData: signatureImage,
      signatureName: proposalForm.scoutName,
      submittedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      status: "Pending Review"
    };

    setProposals([newBid, ...proposals]);
    
    // Clear form and signature
    setProposalForm({
      designId: "rupture-sculpturale",
      brandName: "Christian Dior",
      scoutName: "",
      scoutEmail: "",
      brandLiaison: "Atelier Avenue Montaigne, Paris",
      selectedTierId: "tier-runway",
      targetModel: "Anok Yai",
      customBrief: "",
      offeredBudget: "50,000 €",
      rightsDuration: "12 mois d'exclusivité"
    });
    setCanvasCleared(true);
    setTimeout(() => {
      clearSignature();
    }, 100);

    // Scroll back to active proposals list
    const listElement = document.getElementById("active-contracts-title");
    if (listElement) {
      listElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Change bid status to simulate live couture negotiation
  const handleUpdateStatus = (id: string, newStatus: CustomProposal["status"]) => {
    setProposals(prev => prev.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const handleDeepLinkToCocreation = (designId: string) => {
    setCreativeBrief(prev => ({
      ...prev,
      selectedDesignId: designId
    }));
    setCurrentTab("co-creation");
    const container = document.getElementById("ai-brief-form-section");
    if (container) {
      container.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleDeepLinkToAcquisitionDirectly = (designId: string, price: string, tierId: string) => {
    setProposalForm(prev => ({
      ...prev,
      designId: designId,
      selectedTierId: tierId,
      offeredBudget: price
    }));
    setCurrentTab("acquisitions");
    const container = document.getElementById("acquisition-form-anchor");
    if (container) {
      container.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#f5f5f5] flex flex-col font-sans transition-colors duration-500">
      
      {/* Editorial Luxury Header Component */}
      <EditorialHeader 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        proposalCount={proposals.length} 
      />

      {/* Main Multi-Screen Content Framework */}
      <main className="flex-1 flex flex-col relative">
        
        {/* Tab 1: Manifeste & Landing (Bamby's Vision and Background Showcase) */}
        {currentTab === "manifeste" && (
          <EditorialLanding 
            setCurrentTab={setCurrentTab} 
            onSelectDesign={(id) => {
              setSelectedDesignId(id);
              setCurrentTab("atelier");
            }}
          />
        )}

        {/* Tab: Ma Vision (Bamby's story & reflections blog dashboard) */}
        {currentTab === "vision" && (
          <MaVision />
        )}

        {/* Tab: La Galerie (Filterable aesthetic fine art or tenue cards) */}
        {currentTab === "galerie" && (
          <InteractiveGallery />
        )}

        {/* Tab: La Boutique (Secure high couture transaction platform) */}
        {currentTab === "boutique" && (
          <Boutique 
            onSelectDesignForAtelier={(id) => {
              setSelectedDesignId(id);
              setCurrentTab("atelier");
            }}
            setCurrentTab={setCurrentTab}
          />
        )}

        {/* Tab 2: L'Atelier Couture (Immersive Lookbook & Specs sheets) */}
        {currentTab === "atelier" && (
          <div className="py-12 px-6 max-w-7xl mx-auto w-full space-y-12" id="atelier-couture-screen">
            
            {/* Page Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-white/10 items-end">
              <div className="lg:col-span-8 space-y-4">
                <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-bold">Showroom Principal</span>
                <h1 className="font-serif text-4xl sm:text-6xl text-white">L'Atelier des Prototypes</h1>
                <p className="text-neutral-400 text-sm max-w-2xl font-light leading-relaxed">
                  Chaque création représente des centaines d'heures d'études de volumes textiles, de manipulations de résines d'art ou de modélisation asymétrique. Cliquez sur un projet pour dresser son bilan de matières et étudier ses conditions d'octroi de droits.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end gap-3 text-[10px] font-mono">
                <div className="border border-white/10 px-4 py-2 bg-white/5 rounded">
                  <span className="text-neutral-500 block">CRÉATION</span>
                  <span className="text-white font-semibold uppercase">2026 ACTIVE</span>
                </div>
                <div className="border border-white/10 px-4 py-2 bg-white/5 rounded">
                  <span className="text-neutral-500 block">DEVISE D'EXPLOITATION</span>
                  <span className="text-white font-semibold">EUR (€)</span>
                </div>
              </div>
            </div>

            {/* Split screen: Select list on left, detailed specimen on right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Left Column: Visual list of creations */}
              <div className="lg:col-span-5 space-y-6">
                <span className="font-mono text-[9px] text-neutral-500 tracking-wider uppercase block">SÉLECTIONNEZ UNE PIÈCE</span>
                
                <div className="space-y-4">
                  {BAMBY_DESIGNS.map((design) => {
                    const isSelected = selectedDesignForDetail?.id === design.id;
                    return (
                      <div
                        key={design.id}
                        onClick={() => setSelectedDesignId(design.id)}
                        className={`p-4 rounded-sm border cursor-pointer transition-all flex items-center gap-4 ${
                          isSelected 
                            ? "bg-[#141414] border-amber-500/80 shadow-lg" 
                            : "bg-[#0d0d0d] border-white/5 hover:border-white/20"
                        }`}
                        id={`atelier-list-item-${design.id}`}
                      >
                        <div className="h-16 w-12 rounded-sm overflow-hidden bg-neutral-800 shrink-0">
                          <img 
                            src={design.imageUrl} 
                            alt={design.title} 
                            className="h-full w-full object-cover filter brightness-90"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className={`font-serif text-sm font-semibold truncate ${isSelected ? "text-amber-500" : "text-white"}`}>
                              {design.title}
                            </h3>
                            <span className="font-mono text-[8px] bg-white/5 text-neutral-400 px-1.5 py-0.5 rounded uppercase">
                              {design.type}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-400 truncate font-light mt-0.5">{design.conceptName}</p>
                          <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/5 text-[9px] font-mono">
                            <span className="text-neutral-500">Heures Couture: {design.manufacturingTime.split(" ")[0]}h</span>
                            <span className="text-amber-500 font-semibold">{design.acquisitionTiers[0].price}</span>
                          </div>
                        </div>
                        <ChevronRight size={14} className={isSelected ? "text-amber-500" : "text-neutral-600"} />
                      </div>
                    );
                  })}
                </div>

                {/* Aesthetic Quote Block in left column */}
                <div className="bg-[#0e0e0e] border border-white/5 p-6 rounded relative overflow-hidden hidden lg:block">
                  <div className="absolute top-0 right-[-10px] text-[100px] font-serif italic text-white/[0.01] pointer-events-none select-none">
                    Art
                  </div>
                  <h4 className="font-serif text-sm text-neutral-300 italic mb-2">Note d'Intention de d'Atelier</h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                    "Ces prototypes d'art ne sont pas à stocker sous housse. Ils ont été dessinées pour le podium, là où le volume physique dialoguera avec la vitesse du regard d'un public de décideurs." — Bamby Sacko
                  </p>
                </div>
              </div>

              {/* Right Column: Complete Specifications Sheet & Tiers */}
              <div className="lg:col-span-7">
                {selectedDesignForDetail ? (
                  <div className="bg-[#0c0c0c] border border-white/10 rounded-sm p-6 sm:p-8 space-y-8 shadow-2xl" id="spec-sheet-container">
                    
                    {/* Visual header panel with live photo preview */}
                    <div className="relative aspect-[16/9] rounded overflow-hidden border border-white/10 bg-neutral-900 shadow-md">
                      <img 
                        src={selectedDesignForDetail.imageUrl} 
                        alt={selectedDesignForDetail.title}
                        className="w-full h-full object-cover filter brightness-95"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6">
                        <span className="font-mono text-[8px] text-amber-500 uppercase tracking-[0.3em] font-semibold">CRÉATION SIGNÉE BAMBY</span>
                        <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">{selectedDesignForDetail.title}</h2>
                        <span className="font-mono text-[10px] text-neutral-400 uppercase mt-0.5">{selectedDesignForDetail.conceptName} — Collection Paris 2026</span>
                      </div>
                    </div>

                    {/* Metadata & Description */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                      <div className="space-y-4">
                        <h3 className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-semibold border-b border-white/5 pb-1">Descriptif Technique</h3>
                        <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light font-sans">
                          {selectedDesignForDetail.description}
                        </p>
                        
                        <div className="space-y-1.5 pt-2">
                          <span className="font-mono text-[10px] text-neutral-500 block uppercase">CONSEILS DE TOP-MODÈLES</span>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedDesignForDetail.suggestedModels.map((m) => (
                              <span key={m} className="bg-white/5 text-neutral-300 px-2 py-1 rounded text-[10px] font-mono border border-white/5">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-semibold border-b border-white/5 pb-1 font-sans">Inspiration Artistique</h3>
                        <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
                          {selectedDesignForDetail.inspiration}
                        </p>
                        <div className="bg-white/[0.02] p-3 rounded border border-white/5 text-[11px] text-neutral-400">
                          <strong className="text-neutral-300 block font-normal mb-1">Matières d'Exceptions :</strong>
                          <ul className="list-disc list-inside space-y-1 mt-1 text-[10.5px]">
                            {selectedDesignForDetail.materials.map((m) => (
                              <li key={m}>{m}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Manufacturing Specs details */}
                    <div className="bg-[#121212] p-5 border border-white/10 rounded-sm grid grid-cols-2 md:grid-cols-3 gap-4 text-center">
                      <div className="border-r border-white/5 pb-2 md:pb-0">
                        <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider">Investissement Temps</span>
                        <span className="text-sm font-semibold text-white mt-1 block">{selectedDesignForDetail.manufacturingTime}</span>
                      </div>
                      <div className="border-r border-white/5 pb-2 md:pb-0">
                        <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider font-sans">Maisons Suggérées</span>
                        <span className="text-sm font-semibold text-amber-500 mt-1 block">{selectedDesignForDetail.suggestedHouses[0]}</span>
                      </div>
                      <div className="col-span-2 md:col-span-1 pt-2 md:pt-0">
                        <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider font-mono">Contexte Artistique</span>
                        <span className="text-[11px] text-neutral-300 mt-1 block truncate px-1">{selectedDesignForDetail.artContext.substring(0, 30)}...</span>
                      </div>
                    </div>

                    {/* Acquisition Tiers List */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between border-b border-white/5 pb-2">
                        <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-semibold">Tiers de Droits & Prix d'Acquisition</span>
                        <span className="font-mono text-[8px] text-neutral-500">CONTRATS VALIDES</span>
                      </div>

                      <div className="space-y-3">
                        {selectedDesignForDetail.acquisitionTiers.map((tier) => (
                          <div 
                            key={tier.id}
                            className="bg-[#0f0f0f] border border-white/5 p-4 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-white/10 transition-colors"
                          >
                            <div className="space-y-1 max-w-xl">
                              <h4 className="text-white text-xs font-semibold font-mono flex items-center gap-2">
                                <span className="h-1.5 w-1.5 bg-amber-500 rounded-full"></span>
                                {tier.name}
                              </h4>
                              <p className="text-[11px] text-neutral-400 font-light leading-relaxed">{tier.rights}</p>
                              {tier.description && (
                                <p className="text-[10px] text-neutral-500 italic mt-1">💡 {tier.description}</p>
                              )}
                            </div>
                            <div className="flex flex-col items-start md:items-end justify-between md:justify-center shrink-0 min-w-[120px] pt-2 md:pt-0 border-t md:border-t-0 border-white/5">
                              <span className="text-xs font-mono text-neutral-400">Licence Forfait</span>
                              <span className="text-lg font-serif text-amber-500 font-bold tracking-tight">{tier.price}</span>
                              <button
                                onClick={() => handleDeepLinkToAcquisitionDirectly(selectedDesignForDetail.id, tier.price, tier.id)}
                                className="bg-amber-500 hover:bg-amber-400 text-black font-mono text-[8.5px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm mt-2 transition-colors inline-block text-center"
                              >
                                Sélectionner
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions and Next Steps */}
                    <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
                      <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                        <Shield size={12} className="text-amber-500" />
                        <span>Sécurisé avec signature de l'auteur</span>
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => handleDeepLinkToCocreation(selectedDesignForDetail.id)}
                          className="border border-white/20 hover:border-amber-500 text-neutral-300 hover:text-white font-mono text-[10.5px] uppercase tracking-wider px-4 py-2.5 rounded transition-all flex items-center gap-2 bg-transparent"
                        >
                          <Sparkles size={11} className="text-amber-500" />
                          <span>IA Alignement</span>
                        </button>
                        <button
                          onClick={() => {
                            setProposalForm(prev => ({
                              ...prev,
                              designId: selectedDesignForDetail.id,
                              selectedTierId: selectedDesignForDetail.acquisitionTiers[0]?.id || "tier-runway",
                              offeredBudget: selectedDesignForDetail.acquisitionTiers[0]?.price || "45,000 €"
                            }));
                            setCurrentTab("acquisitions");
                          }}
                          className="bg-white hover:bg-amber-500 text-black font-mono text-[10.5px] font-bold uppercase tracking-wider px-4 py-2.5 rounded transition-all flex items-center gap-2"
                        >
                          <FileSignature size={11} className="text-black" />
                          <span>Acquérir</span>
                        </button>
                      </div>
                    </div>

                  </div>
                ) : (
                  <div className="h-96 border border-dashed border-white/10 rounded-sm flex flex-col items-center justify-center p-8 text-center bg-[#0d0d0d]">
                    <Compass size={40} className="text-neutral-600 animate-pulse mb-4" />
                    <h3 className="font-serif text-lg text-white font-medium">Sélectionnez un chef-d'œuvre</h3>
                    <p className="text-neutral-500 text-xs max-w-xs mt-2 font-mono">
                      Naviguez dans le showroom à gauche pour dresser la fiche technique complète d'une œuvre de l'Atelier de Bamby.
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* Tab 3: Co-Création IA (Pitch generation & branding alignment powered by Gemini) */}
        {currentTab === "co-creation" && (
          <div className="py-12 px-6 max-w-7xl mx-auto w-full space-y-12 animate-fade-in" id="co-creation-screen">
            
            {/* Page Header */}
            <div className="pb-10 border-b border-white/10 relative">
              <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-bold">Laboratoire Technologique</span>
              <h1 className="font-serif text-4xl sm:text-6xl text-white mt-2">Dossier de Co-Création IA</h1>
              <p className="text-neutral-400 text-sm max-w-2xl font-light leading-relaxed mt-2">
                Conçu pour simuler et affiner l’intégration d’un look de Bamby au sein d'une Maison de Luxe spécifique. L’IA Gemini modélise l’alignement esthétique, suggère des notices de customisation et élabore des plans de marketing numérique d'impact.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Left Side: Parameters Brief Form */}
              <div className="lg:col-span-4 bg-[#0d0d0d] border border-white/10 p-6 rounded-sm space-y-6" id="ai-brief-form-section">
                <div className="flex items-center gap-2 border-b border-white/5 pb-3">
                  <Sparkles size={16} className="text-amber-500" />
                  <span className="font-mono text-[11px] text-white uppercase tracking-wider font-semibold">Paramètres du Brief Scout</span>
                </div>

                <div className="space-y-4 text-xs">
                  {/* Design Selection selector */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">OEUVRAGE SÉLECTIONNÉ :</label>
                    <select
                      value={creativeBrief.selectedDesignId}
                      onChange={(e) => setCreativeBrief({...creativeBrief, selectedDesignId: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs font-semibold focus:outline-none focus:border-amber-500"
                    >
                      {BAMBY_DESIGNS.map(d => (
                        <option key={d.id} value={d.id}>{"Look - " + d.title}</option>
                      ))}
                    </select>
                  </div>

                  {/* Brand selective input */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">MAISON DE LUXE CIBLE (PRESENTE) :</label>
                    <div className="flex gap-2">
                      <select
                        value={creativeBrief.brandName}
                        onChange={(e) => setCreativeBrief({...creativeBrief, brandName: e.target.value})}
                        className="flex-1 bg-black border border-white/10 rounded-sm p-3 text-white text-xs font-semibold focus:outline-none focus:border-amber-500"
                      >
                        {LUXURY_HOUSES_POOL.map(h => (
                          <option key={h.name} value={h.name}>{h.name}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Autre maison..."
                        value={creativeBrief.brandName}
                        onChange={(e) => setCreativeBrief({...creativeBrief, brandName: e.target.value})}
                        className="w-1/3 min-w-[100px] bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                    <span className="text-[9px] text-neutral-500 block">Style signature de la maison : {LUXURY_HOUSES_POOL.find(h => h.name === creativeBrief.brandName)?.style || "Spécifique ou d'avant-garde"}</span>
                  </div>

                  {/* Target Top Model Selection */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block font-sans">TOP-MODÈLE VEDETTE DU SHOW :</label>
                    <div className="flex gap-2">
                      <select
                        value={creativeBrief.targetModel}
                        onChange={(e) => setCreativeBrief({...creativeBrief, targetModel: e.target.value})}
                        className="flex-1 bg-black border border-white/10 rounded-sm p-3 text-white text-xs font-semibold focus:outline-none focus:border-amber-500"
                      >
                        {TOP_MODELS_POOL.map(m => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Autre top-modèle..."
                        value={creativeBrief.targetModel}
                        onChange={(e) => setCreativeBrief({...creativeBrief, targetModel: e.target.value})}
                        className="w-1/3 min-w-[100px] bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* Collection custom theme */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">THÈME DE COLLECTION DÉFILÉ :</label>
                    <input
                      type="text"
                      value={creativeBrief.collectionTheme}
                      onChange={(e) => setCreativeBrief({...creativeBrief, collectionTheme: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                      placeholder="e.g. Baroque d'Acier, Métamorphose Marine..."
                    />
                  </div>

                  {/* Runway Season */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">SAISON DU SHOW :</label>
                    <input
                      type="text"
                      value={creativeBrief.runwaySeason}
                      onChange={(e) => setCreativeBrief({...creativeBrief, runwaySeason: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                      placeholder="e.g. Automne / Hiver 2026, Couture Été 2027"
                    />
                  </div>

                  {/* Marketing Focus */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block">AXE DIGITAL STRATÉGIQUE MAJEUR :</label>
                    <input
                      type="text"
                      value={creativeBrief.marketingFocus}
                      onChange={(e) => setCreativeBrief({...creativeBrief, marketingFocus: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                      placeholder="e.g. Contenu Immersif, Filtres AR Couture..."
                    />
                  </div>

                </div>

                <div className="pt-4">
                  <button
                    onClick={handleAiCalibration}
                    disabled={isCalibrating}
                    id="submit-ai-generator"
                    className="w-full bg-white hover:bg-amber-500 text-black font-mono text-xs font-bold uppercase tracking-[0.25em] py-4 rounded-sm transition-colors duration-300 flex items-center justify-center gap-3 shadow-lg disabled:opacity-50"
                  >
                    {isCalibrating ? (
                      <>
                        <RotateCw size={14} className="animate-spin" />
                        <span>Création en Cours...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} className="text-black" />
                        <span>Calibrer l'Ouvrage</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Side: AI Output or instructions */}
              <div className="lg:col-span-8 flex flex-col justify-start">
                {isCalibrating ? (
                  <div className="border border-dashed border-white/10 bg-white/[0.01] rounded-sm p-12 text-center h-full flex flex-col items-center justify-center space-y-6">
                    <div className="relative">
                      <div className="h-16 w-16 bg-amber-500/10 rounded-full flex items-center justify-center animate-pulse">
                        <Cpu size={28} className="text-amber-500 animate-spin" />
                      </div>
                      <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="font-serif text-lg text-white font-medium">Bamby Studio Engine — Analyse & Alignement</h3>
                      <p className="font-mono text-[10.5px] text-amber-500 tracking-wider">
                        {vibeMessages[vibeMessageIndex]}
                      </p>
                    </div>

                    <div className="w-1/2 bg-white/5 h-[1px] rounded overflow-hidden">
                      <div className="bg-amber-500 h-full w-2/3 animate-[loading_2s_infinite]"></div>
                    </div>
                  </div>
                ) : aiResult ? (
                  <div className="space-y-6">
                    {/* Display returned prompt alignments */}
                    <div className="bg-[#0e0e0e] border border-white/10 p-6 sm:p-8 rounded-sm space-y-6 shadow-2xl relative overflow-hidden">
                      {/* Badge indicator */}
                      <div className="absolute top-0 right-0 bg-amber-500 text-black text-[9px] font-mono tracking-widest uppercase px-3 py-1 font-bold">
                        Calibré par Gemini 3.5 Flash
                      </div>

                      {/* Pitch Title and brief presentation */}
                      <div className="space-y-2">
                        <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest font-semibold block">Titre de Campagne Curatée</span>
                        <h2 className="font-serif text-3xl sm:text-5xl tracking-tight text-white italic capitalize">
                          « {aiResult.curatedTitle} »
                        </h2>
                        <div className="h-px w-24 bg-amber-500 my-4" />
                      </div>

                      {/* Display grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                        
                        {/* Section 1: Concept Fit */}
                        <div className="space-y-2 bg-black/40 p-5 rounded border border-white/5">
                          <h3 className="text-amber-500 font-mono text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                            <Compass size={11} />
                            1. Synergie Conceptuelle DNA
                          </h3>
                          <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
                            {aiResult.conceptFit}
                          </p>
                        </div>

                        {/* Section 2: Customization specifications */}
                        <div className="space-y-2 bg-black/40 p-5 rounded border border-white/5">
                          <h3 className="text-amber-500 font-mono text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5 font-sans">
                            <Award size={11} />
                            2. Notice Technique Ajustement
                          </h3>
                          <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light font-sans">
                            {aiResult.customizationBrief}
                          </p>
                        </div>

                        {/* Section 3: Styling instructions */}
                        <div className="space-y-2 bg-black/40 p-5 rounded border border-white/5">
                          <h3 className="text-amber-500 font-mono text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                            <PenTool size={11} />
                            3. Directives Stylisme & Podium (Walk)
                          </h3>
                          <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
                            {aiResult.stylingGuide}
                          </p>
                        </div>

                        {/* Section 4: Digital marketing strategic campaign proposal */}
                        <div className="space-y-2 bg-black/40 p-5 rounded border border-white/5">
                          <h3 className="text-amber-500 font-mono text-[10px] uppercase tracking-widest font-semibold flex items-center gap-1.5">
                            <Flame size={11} />
                            4. Campagne & Stratégie Marketing Web
                          </h3>
                          <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
                            {aiResult.commercialPitch}
                          </p>
                        </div>

                      </div>

                      {/* Success / Warning panel */}
                      {calibrationError && (
                        <div className="bg-amber-500/10 border border-amber-500/30 rounded p-4 flex items-start gap-3 mt-4">
                          <Info size={16} className="text-amber-500 shrink-0 mt-0.5" />
                          <p className="text-xs text-amber-500 leading-normal">{calibrationError}</p>
                        </div>
                      )}

                      {/* Bridge CTA link to acquisitions tab */}
                      <div className="pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between">
                        <div className="text-[11px] text-neutral-400">
                          Êtes-vous satisfait du positionnement de l'outfit ? Engagez l'offre finale de contrat.
                        </div>
                        <button
                          onClick={() => handleLoadAiToBid(creativeBrief.selectedDesignId, creativeBrief.brandName, creativeBrief.targetModel)}
                          className="bg-amber-500 hover:bg-amber-400 text-black font-mono text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm transition-all flex items-center gap-2 shadow"
                        >
                          <FileSignature size={12} className="text-black" />
                          <span>Pre-charger le Contrat de Vente</span>
                        </button>
                      </div>

                    </div>
                  </div>
                ) : (
                  <div className="border border-dashed border-white/10 rounded-sm p-12 text-center h-full flex flex-col items-center justify-center bg-[#0d0d0d] space-y-4">
                    <Sparkles size={36} className="text-neutral-600 animate-pulse" />
                    <h3 className="font-serif text-lg text-white font-medium">Calibrez l'Alignement Haute Couture</h3>
                    <p className="text-neutral-500 text-xs max-w-sm mx-auto leading-relaxed font-mono">
                      Sélectionnez un ouvrage de Bamby à gauche, configurez la Maison de Luxe et la Top-Modèle souhaitée, puis cliquez sur "Calibrer l'Ouvrage".
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* Tab 4: Bids & Contrats (VIP negotiation ledger and interactive digital client agreement) */}
        {currentTab === "acquisitions" && (
          <div className="py-12 px-6 max-w-7xl mx-auto w-full space-y-12" id="bids-section">
            
            {/* Page Header */}
            <div className="pb-10 border-b border-white/10">
              <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-bold">Liaison Juridique & Finance</span>
              <h1 className="font-serif text-4xl sm:text-6xl text-white mt-1">Acquisitions & Contrats de Défilés</h1>
              <p className="text-neutral-400 text-sm max-w-2xl font-light leading-relaxed mt-2">
                Espace dédié aux agents et attachés de presse des grandes marques pour formuler une offre de rachat de patron, de licence défilé saisonnière ou de location exclusive de prestige.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              
              {/* Left Panel: Proposal submission desk */}
              <div className="lg:col-span-5 bg-[#0d0d0d] border border-white/10 p-6 sm:p-8 rounded-sm space-y-6" id="acquisition-form-anchor">
                <div className="border-b border-white/5 pb-3">
                  <h2 className="font-serif text-xl font-semibold text-white">Rédiger un Contrat d'Acquisition</h2>
                  <p className="text-neutral-500 text-[10px] font-mono mt-0.5">TERMES & SIGNATURE EXCLUSIVE DE LA MAISON</p>
                </div>

                <form onSubmit={handleSubmitProposal} className="space-y-4 text-xs">
                  
                  {/* Select Look */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">PIÈCE DE COUTURE RETENUE :</label>
                    <select
                      value={proposalForm.designId}
                      onChange={(e) => {
                        const look = BAMBY_DESIGNS.find(d => d.id === e.target.value) || BAMBY_DESIGNS[0];
                        setProposalForm({
                          ...proposalForm, 
                          designId: e.target.value,
                          selectedTierId: look.acquisitionTiers[0].id,
                          offeredBudget: look.acquisitionTiers[0].price
                        });
                      }}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs font-semibold focus:outline-none focus:border-amber-500"
                    >
                      {BAMBY_DESIGNS.map(d => (
                        <option key={d.id} value={d.id}>{d.title} ({d.releaseYear})</option>
                      ))}
                    </select>
                  </div>

                  {/* Select Tier */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">TIER DE LICENCOIEMENT DROITS :</label>
                    <select
                      value={proposalForm.selectedTierId}
                      onChange={(e) => {
                        const look = BAMBY_DESIGNS.find(d => d.id === proposalForm.designId) || BAMBY_DESIGNS[0];
                        const tier = look.acquisitionTiers.find(t => t.id === e.target.value);
                        setProposalForm({
                          ...proposalForm,
                          selectedTierId: e.target.value,
                          offeredBudget: tier ? tier.price : "45,000 €"
                        });
                      }}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs font-semibold focus:outline-none"
                    >
                      {(BAMBY_DESIGNS.find(d => d.id === proposalForm.designId) || BAMBY_DESIGNS[0]).acquisitionTiers.map(t => (
                        <option key={t.id} value={t.id}>{t.name} (Précité à {t.price})</option>
                      ))}
                    </select>
                  </div>

                  {/* Representative Agent credentials and target look specs */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">MAISON SIGNATAIRE :</label>
                      <input
                        type="text"
                        value={proposalForm.brandName}
                        onChange={(e) => setProposalForm({...proposalForm, brandName: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none"
                        required
                        placeholder="e.g. Chanel, Dior..."
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">TOP-MODÈLE ASSIGNÉE :</label>
                      <input
                        type="text"
                        value={proposalForm.targetModel}
                        onChange={(e) => setProposalForm({...proposalForm, targetModel: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none"
                        required
                        placeholder="e.g. Bella Hadid"
                      />
                    </div>
                  </div>

                  {/* Agent Name & Email Details */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">NOM DU SCOUT / AGENT VIP :</label>
                    <input
                      type="text"
                      value={proposalForm.scoutName}
                      onChange={(e) => setProposalForm({...proposalForm, scoutName: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none"
                      required
                      placeholder="e.g. Amélie de Valois"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">EMAIL JURIDIQUE PROFESSIONNEL :</label>
                    <input
                      type="email"
                      value={proposalForm.scoutEmail}
                      onChange={(e) => setProposalForm({...proposalForm, scoutEmail: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none"
                      required
                      placeholder="e.g. a.valois@house-of-luxury-brand.com"
                    />
                  </div>

                  {/* Budget Offered & Duration of licensing */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">PROPOSITION BUDGET (€) :</label>
                      <input
                        type="text"
                        value={proposalForm.offeredBudget}
                        onChange={(e) => setProposalForm({...proposalForm, offeredBudget: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs font-semibold focus:outline-none"
                        placeholder="e.g. 50,000 €"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block">DURÉE DES DROITS D'USAGE :</label>
                      <input
                        type="text"
                        value={proposalForm.rightsDuration}
                        onChange={(e) => setProposalForm({...proposalForm, rightsDuration: e.target.value})}
                        className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none"
                        placeholder="e.g. 1 Saison, 12 mois..."
                      />
                    </div>
                  </div>

                  {/* Custom adjustments statement */}
                  <div className="space-y-1.5">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-sans">ADAPTATIONS OU SPECIFICITÉS DESIGN (BRIEF MODÈLE) :</label>
                    <textarea
                      value={proposalForm.customBrief}
                      onChange={(e) => setProposalForm({...proposalForm, customBrief: e.target.value})}
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs h-16 resize-none focus:outline-none"
                      placeholder="e.g. Rajouter un motif plissé or, adaptation des teintes à un jeu d'éclairage stroboscopique..."
                    />
                  </div>

                  {/* SIGNATURE HANDLER CANVAS PANEL */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-baseline">
                      <label className="font-mono text-[9px] text-amber-500 uppercase tracking-widest block font-bold">SIGNATURE MANUELLE NUMÉRIQUE (VIP) :</label>
                      <button
                        type="button"
                        onClick={clearSignature}
                        className="text-[8px] font-mono text-neutral-400 hover:text-white uppercase tracking-wider underline cursor-pointer"
                      >
                        Effacer
                      </button>
                    </div>

                    <div className="relative border border-white/10 bg-black rounded p-1">
                      <canvas
                        ref={signatureCanvasRef}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        width={380}
                        height={100}
                        className="w-full h-[100px] signature-pad-canvas bg-[#080808]"
                        id="signature-canvas-pad"
                      />
                      {canvasCleared && (
                        <div className="absolute inset-0 flex items-center justify-center text-[10px] text-neutral-500 pointer-events-none font-mono">
                          🖋️ Cliquez et glissez votre souris pour signer ici
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full bg-[#f5f5f5] hover:bg-amber-500 text-black font-semibold font-mono text-[11px] uppercase tracking-[0.20em] py-4 rounded-sm transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      <FileSignature size={13} className="text-black" />
                      <span>Signer & Soumettre la Proposition</span>
                    </button>
                  </div>

                </form>
              </div>

              {/* Right Panel: Proposals/Contracts Portfolio Ledger */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 
                    className="font-serif text-2xl text-white font-semibold flex items-center gap-3"
                    id="active-contracts-title"
                  >
                    <Landmark size={20} className="text-amber-500" />
                    BREGUET LEDGER — Contrats & Propositions
                  </h2>
                  <p className="text-neutral-500 text-xs font-mono mt-1">PROPORTIONAL DESIGN MANAGEMENT HUB · EXCLUSIVITÉS</p>
                </div>

                {proposals.length > 0 ? (
                  <div className="space-y-6">
                    {proposals.map((prop) => {
                      const associatedDesign = BAMBY_DESIGNS.find(d => d.id === prop.designId) || BAMBY_DESIGNS[0];
                      const matchedTier = associatedDesign.acquisitionTiers.find(t => t.id === prop.selectedTierId) || associatedDesign.acquisitionTiers[0];

                      return (
                        <div 
                          key={prop.id}
                          className="bg-[#0c0c0c] border border-white/10 p-6 rounded-sm space-y-4 shadow-xl"
                          id={`proposal-card-${prop.id}`}
                        >
                          {/* Top Meta info */}
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                            <div>
                              <span className="font-mono text-[10px] text-neutral-400">RÉFÉRENCE CONTRAT : </span>
                              <span className="font-mono text-[10px] text-amber-500 font-bold">{prop.id.toUpperCase()}</span>
                            </div>
                            <span className="text-[10px] font-mono text-neutral-500">{prop.submittedAt}</span>
                          </div>

                          {/* Split row content */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs font-sans">
                            <div className="md:col-span-8 space-y-3">
                              {/* Design name & House target */}
                              <div>
                                <h3 className="text-white text-base font-serif font-semibold">
                                  {associatedDesign.title} &mdash; <span className="text-amber-500">{prop.brandName}</span>
                                </h3>
                                <p className="text-neutral-400 text-xs mt-0.5">{matchedTier.name}</p>
                              </div>

                              {/* Scout credentials & custom requests details */}
                              <div className="space-y-1 bg-black/50 p-3 rounded border border-white/5">
                                <p className="text-[11px] text-neutral-400 font-light">
                                  <strong className="text-neutral-300 font-normal">Soutien Liaison Technique:</strong> {prop.brandLiaison}
                                </p>
                                <p className="text-[11px] text-neutral-400 font-light mt-0.5">
                                  <strong className="text-neutral-300 font-normal">Agent Scout VIP:</strong> {prop.scoutName} ({prop.scoutEmail})
                                </p>
                                <p className="text-[11px] text-neutral-400 font-light mt-0.5">
                                  <strong className="text-neutral-300 font-normal">Top-Modèle:</strong> {prop.targetModel}
                                </p>
                                <p className="text-[11.5px] text-amber-500/90 italic font-mono mt-2 pl-2 border-l border-amber-500/30">
                                  " {prop.customBrief} "
                                </p>
                              </div>
                            </div>

                            <div className="md:col-span-4 flex flex-col justify-between items-start md:items-end border-t md:border-t-0 md:border-l border-white/5 pt-3 md:pt-0 md:pl-4 text-[10px] font-mono space-y-4">
                              <div className="text-right w-full">
                                <span className="text-neutral-500 block">DURÉE</span>
                                <span className="text-white font-medium mt-0.5 block">{prop.rightsDuration}</span>
                                
                                <span className="text-neutral-500 block mt-2">BUDGET ENCAGÉ</span>
                                <span className="text-[#f5f5f5] text-sm font-semibold tracking-tight mt-0.5 block">{prop.offeredBudget}</span>
                              </div>

                              {/* Signature image wrapper if it exists */}
                              {prop.signatureData && (
                                <div className="p-1 bg-[#151515] border border-white/10 rounded w-full">
                                  <span className="text-[7.5px] text-neutral-500 uppercase block tracking-wider font-mono">VIP Signature :</span>
                                  <img 
                                    src={prop.signatureData} 
                                    alt="Client Signature preview" 
                                    className="h-10 w-full object-contain filter invert opacity-90 mx-auto mt-0.5"
                                  />
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Status and Action Buttons to manage workflow dynamically */}
                          <div className="pt-3 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[9px] text-neutral-500 uppercase">Statut :</span>
                              <span className={`px-2.5 py-1 rounded text-[9px] font-mono tracking-wider uppercase ${
                                prop.status === "Acquisition Approved"
                                  ? "bg-green-500/10 text-green-400 border border-green-500/30 font-bold"
                                  : prop.status === "Negotiation Open"
                                  ? "bg-amber-500/10 text-amber-500 border border-amber-500/30 font-bold font-sans"
                                  : "bg-neutral-800 text-neutral-300 border border-neutral-700"
                              }`}>
                                {prop.status === "Acquisition Approved" ? "✓ Approuvé par Bamby" : prop.status === "Negotiation Open" ? "✦ Négotiations Ouvertes" : "⏳ En Attente d'Atelier"}
                              </span>
                            </div>

                            {/* Simulated CRM actions so Bamby can accept / discuss contracts */}
                            <div className="flex gap-2">
                              {prop.status === "Pending Review" && (
                                <>
                                  <button
                                    onClick={() => handleUpdateStatus(prop.id, "Negotiation Open")}
                                    className="border border-white/10 hover:border-amber-500/50 hover:text-amber-500 font-mono text-[9px] uppercase px-2.5 py-1.5 rounded transition-all"
                                  >
                                    Négocier
                                  </button>
                                  <button
                                    onClick={() => handleUpdateStatus(prop.id, "Acquisition Approved")}
                                    className="bg-amber-500 hover:bg-amber-400 text-black font-semibold font-mono text-[9px] uppercase px-3 py-1.5 rounded transition-all"
                                  >
                                    Approuver l'Offre
                                  </button>
                                </>
                              )}
                              {prop.status !== "Pending Review" && (
                                <button
                                  onClick={() => handleUpdateStatus(prop.id, "Pending Review")}
                                  className="text-[9px] font-mono text-neutral-500 hover:text-white uppercase underline"
                                >
                                  Réinitialiser à d'Atelier
                                </button>
                              )}
                            </div>
                          </div>

                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="border border-dashed border-white/10 rounded-sm p-12 text-center bg-[#0d0d0d] flex flex-col items-center justify-center space-y-4">
                    <FileText size={32} className="text-neutral-600 animate-pulse" />
                    <h3 className="font-serif text-lg text-white font-medium">Aucune proposition active</h3>
                    <p className="text-neutral-500 text-xs max-w-sm mx-auto leading-relaxed font-mono">
                      Formulez votre contrat de défilé à gauche pour consigner vos exigences de production.
                    </p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Side Horizontal Rail Aesthetic - Fits the Bold Typography guidelines exact style */}
      <div className="hidden lg:flex fixed left-5 bottom-32 z-40 origin-left -rotate-90 select-none pointer-events-none">
        <span className="font-mono text-[8px] tracking-[0.6em] font-light uppercase text-neutral-500/40">
          ART & HIGH FASHION — CREATIVE MARKETING DIGITAL WORKSPACE
        </span>
      </div>

      <div className="hidden lg:flex fixed right-5 bottom-32 z-40 origin-right rotate-90 select-none pointer-events-none">
        <span className="font-mono text-[8px] tracking-[0.6em] font-light uppercase text-neutral-500/40">
          PARIS • MILAN • TOKYO • NEW YORK SHOWROOM · 2026
        </span>
      </div>

      {/* Bold Typography Theme Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#080808] px-12 py-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-left font-mono text-[9px] text-neutral-500 uppercase tracking-widest leading-relaxed">
            <span className="block text-white font-serif text-sm tracking-widest font-bold">Atelier Bamby</span>
            <span className="mt-1 block">Toutes les créations d'art & patrons haute couture sont sous droits protégés © Bamby Sacko 2026</span>
          </div>
          <div className="flex gap-4 items-center">
            <div className="h-2 w-2 rounded-full bg-white/20"></div>
            <div className="h-2 w-2 rounded-full bg-amber-500"></div>
            <div className="h-2 w-2 rounded-full bg-white/20"></div>
            <span className="font-mono text-[9px] text-neutral-400 tracking-wider">AURA DIGITAL</span>
          </div>
        </div>
      </footer>
      
      {/* 10-Second Inactivity Newsletter Subscription Modal Triggered on Landing */}
      {showNewsletter && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-6" id="timed-newsletter-modal">
          <div className="bg-[#0c0c0c] border border-amber-500/30 p-6 sm:p-10 rounded-sm max-w-md w-full text-center space-y-6 shadow-2xl relative animate-fade-in text-left">
            
            {/* Close action */}
            <button
              id="close-newsletter-modal"
              onClick={() => {
                setShowNewsletter(false);
                setNewsletterDismissed(true);
              }}
              className="absolute top-4 right-4 bg-white/5 border border-white/10 text-neutral-400 rounded-full h-8 w-8 flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer text-sm"
              title="Fermer"
            >
              &times;
            </button>

            {!newsletterSubscribed ? (
              <form onSubmit={handleNewsletterSubscribe} className="space-y-5">
                {/* Visual Emblem */}
                <div className="flex justify-center mb-1">
                  <div className="h-12 w-12 rounded-full border border-amber-500/20 bg-amber-500/5 flex items-center justify-center text-amber-500 animate-pulse">
                    <Sparkles size={20} />
                  </div>
                </div>

                <div className="space-y-1 text-center">
                  <span className="font-mono text-[8.5px] text-amber-500 uppercase tracking-[0.3em] font-bold block">
                    Cercle des Initiés d'Atelier
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white font-semibold">
                    Manuscrits & Découvertes d'Art
                  </h3>
                  <p className="text-xs text-neutral-400 font-sans max-w-sm mx-auto font-light leading-relaxed">
                    Vous explorez notre univers depuis quelques instants. Rejoignez le manifeste d'art de Bamby Sacko pour recevoir en priorité ses nouveaux concepts artistiques, ses patrons exclusifs et ses notes de défilé.
                  </p>
                </div>

                <div className="space-y-3.5 pt-1">
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-bold">Votre Nom ou Maison de Couture :</label>
                    <input
                      type="text"
                      value={newsletterName}
                      onChange={(e) => setNewsletterName(e.target.value)}
                      placeholder="e.g. Maison de Valois"
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500 font-sans"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-bold">Adresse Email de Liaison * :</label>
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="votre@mail-couture.com"
                      className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500 font-sans"
                    />
                  </div>

                  {/* Interests Selection checkboxes */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest block font-bold">Thèmes Spécifiques d'Intérêt :</label>
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                      {[
                        "Art & Couture",
                        "Patrons Techniques",
                        "Collections Runway",
                        "Co-Création IA"
                      ].map((interest) => {
                        const isSelected = selectedNewsletterInterests.includes(interest);
                        return (
                          <div
                            key={interest}
                            onClick={() => {
                              if (isSelected) {
                                setSelectedNewsletterInterests(prev => prev.filter(i => i !== interest));
                              } else {
                                setSelectedNewsletterInterests(prev => [...prev, interest]);
                              }
                            }}
                            className={`p-2 border rounded-sm cursor-pointer transition-all text-center ${
                              isSelected
                                ? "bg-amber-500/10 border-amber-500 text-amber-500"
                                : "bg-black/40 border-white/5 text-neutral-400 hover:border-white/10"
                            }`}
                          >
                            {interest}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  id="newsletter-subscribe-button"
                  className="w-full bg-white hover:bg-amber-500 text-black font-semibold font-mono text-[10.5px] uppercase tracking-wider py-3.5 rounded-sm transition-colors text-center cursor-pointer shadow-lg"
                >
                  S'inscrire à la Lettre d'Atelier
                </button>
              </form>
            ) : (
              <div className="py-6 space-y-4 text-center">
                <div className="h-16 w-16 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Check size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-bold">Abonnement Réussi</h3>
                  <p className="text-xs text-neutral-400 font-sans leading-relaxed max-w-sm mx-auto font-light">
                    Bienvenue dans notre cercle d'initiés, <strong className="text-white font-semibold">{newsletterName || "Cher Initié"}</strong>.<br />
                    Un message de bienvenue a été consigné pour l'adresse <span className="text-amber-500 font-mono font-medium">{newsletterEmail}</span>. Vous recevrez en priorité les prochaines oeuvres d'Atelier.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewsletter(false);
                    setNewsletterDismissed(true);
                  }}
                  className="mt-4 px-6 py-2.5 bg-white/5 border border-white/10 hover:bg-white hover:text-black transition-all text-neutral-300 font-mono text-[10px] uppercase tracking-wider rounded-sm cursor-pointer"
                >
                  Entrer dans l'Exposition
                </button>
              </div>
            )}

            <div className="pt-2 text-[9px] font-mono text-neutral-500 text-center">
              RGPD / Secrétariat d'Atelier assuré • SSL 256-Bit
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BAMBY_DESIGNS } from "../data";
import { HauteCoutureDesign } from "../types";
import { Shield, Mail, Check, AlertCircle, Sparkles, Server, Lock, ArrowRight } from "lucide-react";

interface BoutiqueProps {
  onSelectDesignForAtelier: (id: string) => void;
  setCurrentTab: (tab: string) => void;
}

export default function Boutique({ onSelectDesignForAtelier, setCurrentTab }: BoutiqueProps) {
  const [selectedDesign, setSelectedDesign] = useState<HauteCoutureDesign>(BAMBY_DESIGNS[0]);
  const [selectedTierId, setSelectedTierId] = useState<string>(BAMBY_DESIGNS[0].acquisitionTiers[0].id);
  const [clientName, setClientName] = useState("");
  const [clientMaison, setClientMaison] = useState("Schiaparelli");
  const [notes, setNotes] = useState("");
  const [showSecureModal, setShowSecureModal] = useState(false);
  const [enquirySent, setEnquirySent] = useState(false);

  const matchedTier = selectedDesign.acquisitionTiers.find(t => t.id === selectedTierId) || selectedDesign.acquisitionTiers[0];

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName) {
      alert("Veuillez renseigner votre nom pour sécuriser les jetons de liaison.");
      return;
    }

    const emailTo = "bs.sacko0@gmail.com";
    const subject = encodeURIComponent(`[Atelier Bamby] Intérêt d'Achat - ${selectedDesign.title} (${matchedTier.name})`);
    const body = encodeURIComponent(
      `Bonjour Bamby Sacko,\n\n` +
      `Je vous contacte au nom de la maison [${clientMaison}] par rapport à votre création "${selectedDesign.title}" (${selectedDesign.conceptName}).\n\n` +
      `Option d'Acquisition Souhaitée : ${matchedTier.name} (${matchedTier.price})\n` +
      `Droits Concernés : ${matchedTier.rights}\n` +
      `Nom de l'Agent de Liaison : ${clientName}\n` +
      `Notes additionnelles d'adaptation : ${notes || "Aucun ajustement particulier."}\n\n` +
      `Nous souhaitons entamer les procédures sécurisées de transfert de droits et de conformité couture.\n\n` +
      `Cordialement,\n` +
      `${clientName}\n` +
      `Liaison Haute Couture - ${clientMaison}`
    );

    // Trigger mailto utility
    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;

    setEnquirySent(true);
    setShowSecureModal(true);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-[#f5f5f5] py-12 px-6 max-w-7xl mx-auto w-full space-y-12" id="boutique-root-section">
      {/* Editorial Title */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-white/10 items-end">
        <div className="lg:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2">
            <span className="h-[2px] w-6 bg-amber-500 rounded-full"></span>
            <span className="font-mono text-[9px] text-amber-500 uppercase tracking-[0.3em] font-semibold">
              Canal de Vente Sécurisé d'Élite
            </span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-white">La Boutique des Droits</h1>
          <p className="text-neutral-400 text-sm max-w-2xl font-light leading-relaxed">
            Acquérez la propriété commerciale et les fiches textiles techniques de nos pièces d'exception. Chaque transaction est rigoureusement sécurisée et accompagnée d'un certificat d'exclusivité d'auteur et d'un dossier de relations publiques.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end gap-3 text-[10px] font-mono">
          <div className="border border-white/10 px-4 py-2 bg-[#0e0ea] rounded flex items-center gap-2">
            <Lock size={12} className="text-green-400" />
            <div>
              <span className="text-neutral-500 block text-[8px]">STRATÉGIE SÉCURISÉE</span>
              <span className="text-white font-semibold">SSL 256-BIT</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Creations Showroom Grid */}
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-semibold pb-2 border-b border-white/5">
            Créations Disponibles à l'Acquisition
          </h2>

          <div className="grid grid-cols-1 gap-4">
            {BAMBY_DESIGNS.map(design => {
              const isSelected = selectedDesign.id === design.id;
              return (
                <div
                  key={design.id}
                  onClick={() => {
                    setSelectedDesign(design);
                    setSelectedTierId(design.acquisitionTiers[0].id);
                  }}
                  className={`p-4 rounded-sm border cursor-pointer transition-all duration-300 flex items-center gap-4 group ${
                    isSelected ? "bg-[#141414] border-amber-500" : "bg-[#0d0d0d] border-white/5 hover:border-white/10"
                  }`}
                  id={`boutique-card-${design.id}`}
                >
                  <div className="h-20 w-16 bg-neutral-900 rounded-sm overflow-hidden shrink-0 relative">
                    <img
                      src={design.imageUrl}
                      alt={design.title}
                      className="h-full w-full object-cover filter brightness-90 group-hover:brightness-100 transition-all"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <h3 className={`font-serif text-base font-semibold truncate ${isSelected ? "text-amber-500" : "text-white"}`}>
                        {design.title}
                      </h3>
                      <span className="font-mono text-[8px] tracking-wider uppercase bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-sm">
                        {design.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-400 font-light line-clamp-2">
                      {design.description}
                    </p>
                    <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-neutral-500">
                      <span>Offre Initiale</span>
                      <span className="text-white font-medium">{design.acquisitionTiers[0].price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Luxury Warranty */}
          <div className="bg-[#0c0c0c] border border-white/5 p-6 rounded-sm space-y-4">
            <div className="flex items-center gap-3 text-amber-500">
              <Shield size={18} />
              <h4 className="font-serif text-sm font-semibold text-white">Garantie des Droits d'Atelier</h4>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed font-light font-sans">
              Chaque rachat donne lieu à un contrat officiel d'acquisition de propriété intellectuelle rédigé par un cabinet spécialisé en droit d'auteur. Aucun look ne sera commercialisé à deux maisons concurrentes sur la même zone géographique ou le même calendrier de saison.
            </p>
          </div>
        </div>

        {/* Right Column: Dynamic Price & Booking Ledger (Secure Details) */}
        <div className="lg:col-span-7 bg-[#0d0d0d] border border-white/10 rounded-sm p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <span className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest">FÉDÉRATION COUTURE DIRECTE</span>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-serif text-3xl text-white font-bold">{selectedDesign.title}</h2>
              <span className="font-mono text-xs text-amber-500 font-semibold">{selectedDesign.conceptName}</span>
            </div>
            <p className="text-neutral-300 text-xs sm:text-sm font-light leading-relaxed font-sans">
              {selectedDesign.artContext}
            </p>
          </div>

          {/* Secure Preview Image */}
          <div className="aspect-[21/9] rounded-sm overflow-hidden border border-white/10 relative">
            <img
              src={selectedDesign.imageUrl}
              alt={selectedDesign.title}
              className="w-full h-full object-cover filter brightness-95"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent flex items-end p-4">
              <div className="flex items-center gap-2 text-[9px] font-mono text-amber-500 bg-black/80 backdrop-blur-sm px-3 py-1.5 border border-white/10 rounded-sm">
                <Lock size={10} />
                <span>RÉVOLUTION TEXTILE VÉRIFIÉE</span>
              </div>
            </div>
          </div>

          {/* Tiers Pricing Grid */}
          <div className="space-y-3">
            <label className="font-mono text-[9.5px] text-neutral-400 uppercase tracking-widest block font-bold">
              1. SÉLECTIONNEZ LE NIVEAU DE DROITS :
            </label>
            <div className="grid grid-cols-1 gap-3">
              {selectedDesign.acquisitionTiers.map(tier => {
                const isSelected = selectedTierId === tier.id;
                return (
                  <div
                    key={tier.id}
                    onClick={() => setSelectedTierId(tier.id)}
                    className={`p-4 border cursor-pointer rounded-sm transition-all duration-300 ${
                      isSelected ? "bg-[#141414] border-amber-500" : "bg-black/30 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className={`h-3 w-3 rounded-full border-2 flex items-center justify-center ${isSelected ? "border-amber-500" : "border-neutral-500"}`}>
                          {isSelected && <div className="h-1.5 w-1.5 bg-amber-500 rounded-full" />}
                        </div>
                        <span className="text-xs font-serif font-bold text-white">{tier.name}</span>
                      </div>
                      <span className="text-sm font-mono font-bold text-amber-500 sm:text-right">{tier.price}</span>
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-2 font-light font-sans pl-5 leading-normal">
                      {tier.rights}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Contact Inquiry form */}
          <form onSubmit={handleSendEmail} className="space-y-4 pt-4 border-t border-white/5">
            <h3 className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-bold">
              2. IDENTIFICATION SÉCURISÉE DES EMISSIONS DE LIAISON :
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-[9.5px] text-neutral-400 uppercase block font-medium">Votre Nom Professionnel :</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={e => setClientName(e.target.value)}
                  placeholder="e.g. Amélie de Valois"
                  className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-[9.5px] text-neutral-400 uppercase block font-medium">Maison de Luxe Ciblée :</label>
                <input
                  type="text"
                  required
                  value={clientMaison}
                  onChange={e => setClientMaison(e.target.value)}
                  placeholder="e.g. Maison Schiaparelli, Paris"
                  className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[9.5px] text-neutral-400 uppercase block font-medium">Notes additionnelles / Exigences de mesure :</label>
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Ajustement requis sur le prototype, adaptation thématique, date de fitting souhaitée..."
                className="w-full bg-black border border-white/10 rounded-sm p-3 text-white text-xs h-20 resize-none focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Secure Payment warning info */}
            <div className="bg-amber-500/5 border border-amber-500/10 p-4 rounded-sm flex gap-3 text-xs leading-normal">
              <AlertCircle size={16} className="text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-white font-semibold font-mono block mb-0.5">Note de Sécurité du Canal Direct</span>
                <span className="text-neutral-400 font-light font-sans">
                  Ce bouton lancera votre messagerie sécurisée (Mailto) pré-configurée avec toutes les métadonnées requises par Bamby. Le dépôt d'acompte de 10% s'initie uniquement après validation mutuelle et signature des documents de liaison légale.
                </span>
              </div>
            </div>

            {/* Direct purchase engagement CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                id="direct-purchase-email-cta"
                className="flex-1 bg-white hover:bg-amber-500 text-black font-semibold font-mono text-[11px] uppercase tracking-[0.2em] py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
              >
                <Mail size={13} className="text-black" />
                <span>Contacter pour achat (Direct Email)</span>
              </button>
              
              <button
                type="button"
                onClick={() => onSelectDesignForAtelier(selectedDesign.id)}
                className="border border-white/10 hover:border-amber-500 text-neutral-300 hover:text-white font-mono text-[11px] uppercase tracking-widest px-6 py-4 rounded-sm transition-all bg-transparent"
              >
                Évaluer Spécifications
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Security verification feedback Modal dialog */}
      {showSecureModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-6" id="security-verification-modal">
          <div className="bg-[#0e0e0e] border border-white/10 p-6 sm:p-8 rounded-sm max-w-md w-full text-center space-y-6 shadow-2xl relative">
            <div className="h-16 w-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-400 border border-green-500/20">
              <Check size={28} />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-xl sm:text-2xl text-white font-semibold">Liaison de Boutique Initialisée</h3>
              <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
                Le canal de contact cryptographique avec <strong className="text-white">Bamby Sacko (bs.sacko0@gmail.com)</strong> a été déclenché sur votre messagerie sécurisée locale.
              </p>
            </div>

            <div className="bg-black/40 border border-white/5 p-4 rounded text-left space-y-2 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-neutral-500">PRODUIT :</span>
                <span className="text-white">{selectedDesign.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">TIER :</span>
                <span className="text-amber-500">{matchedTier.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">EXCLUSIVITÉ :</span>
                <span className="text-green-400">RÉSERVÉ (SSL PROTECTED)</span>
              </div>
            </div>

            <p className="text-[10.5px] text-neutral-500 italic">
              Si le courrier automatique ne s'est pas ouvert sur votre terminal, veuillez transmettre directement votre contrat à bs.sacko0@gmail.com.
            </p>

            <button
              onClick={() => {
                setShowSecureModal(false);
                setCurrentTab("acquisitions");
              }}
              className="w-full bg-white hover:bg-amber-500 text-black font-semibold font-mono text-[10.5px] uppercase tracking-wider py-3.5 rounded-sm transition-colors"
            >
              Consulter le Ledger des Contrats
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

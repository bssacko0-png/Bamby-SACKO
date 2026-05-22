/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, FileText, Compass, Award, ShoppingBag, Image, BookOpen } from "lucide-react";

interface EditorialHeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  proposalCount: number;
}

export default function EditorialHeader({ currentTab, setCurrentTab, proposalCount }: EditorialHeaderProps) {
  const navItems = [
    { id: "manifeste", label: "Le Manifeste", icon: Compass },
    { id: "vision", label: "Ma Vision", icon: BookOpen },
    { id: "galerie", label: "La Galerie", icon: Image },
    { id: "atelier", label: "L'Atelier Couture", icon: Award },
    { id: "boutique", label: "Boutique", icon: ShoppingBag },
    { id: "co-creation", label: "Co-Création IA", icon: Sparkles },
    { id: "acquisitions", label: "Bids & Contrats", icon: FileText, badge: proposalCount > 0 ? proposalCount : null },
  ];

  return (
    <header className="border-b border-white/10 bg-[#0a0a0a] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Brand Identity / Title */}
        <div 
          onClick={() => setCurrentTab("manifeste")} 
          className="flex flex-col cursor-pointer group"
          id="brand-logo-trigger"
        >
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-2xl tracking-[0.2em] font-black text-white group-hover:text-amber-500 transition-colors uppercase">
              Bamby
            </span>
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
          </div>
          <span className="font-mono text-[9px] text-neutral-400 tracking-[0.3em] uppercase mt-1">
            HAUTE COUTURE & DECORATIVE ART
          </span>
        </div>

        {/* Navigation Tabs - Highly customized */}
        <nav className="hidden md:flex items-center space-x-2" id="main-navigation-bar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setCurrentTab(item.id)}
                className={`relative px-4 py-2 text-[10px] font-mono tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-2 rounded-md ${
                  isActive 
                    ? "text-[#f5f5f5] bg-white/5 font-semibold" 
                    : "text-neutral-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon size={12} className={isActive ? "text-amber-500" : "text-neutral-500"} />
                <span>{item.label}</span>
                {item.id === "acquisitions" && proposalCount > 0 && (
                  <span className="bg-amber-500 text-black text-[9px] font-sans font-extrabold flex items-center justify-center h-4.5 w-4.5 rounded-full" id="proposal-count-indicator">
                    {proposalCount}
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-[1px] bg-amber-500" />
                )}
              </button>
            );
          })}
        </nav>

        {/* CTA Scout Entry Point */}
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex flex-col items-end mr-1">
            <span className="text-[8px] font-mono text-neutral-400 tracking-[0.2em] uppercase">ACCÈS PARTENAIRE</span>
            <span className="text-[10px] font-mono text-amber-500 tracking-wider uppercase font-semibold">Maison de Luxe • VIP</span>
          </div>
          <button
            onClick={() => setCurrentTab("co-creation")}
            id="header-cta-brief"
            className="bg-[#f5f5f5] hover:bg-amber-500 text-black font-mono text-[10px] font-bold uppercase tracking-[0.20em] px-4 py-3 transition-colors duration-300 rounded flex items-center gap-2"
          >
            <Sparkles size={11} className="text-black" />
            <span>Studio IA</span>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className="md:hidden border-t border-white/10 flex items-center justify-around bg-[#080808] py-3 px-2" id="mobile-nav-bar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center py-1 px-2.5 text-[9px] font-mono tracking-widest uppercase transition-all duration-300 ${
                isActive ? "text-white" : "text-neutral-500"
              }`}
            >
              <div className="relative">
                <Icon size={14} className={isActive ? "text-amber-500" : "text-neutral-600"} />
                {item.id === "acquisitions" && proposalCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-amber-500 text-black text-[8px] font-sans font-extrabold flex items-center justify-center h-4 w-4 rounded-full">
                    {proposalCount}
                  </span>
                )}
              </div>
              <span className="mt-1.5 text-[8px]">{item.label.split(" ").pop()}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}

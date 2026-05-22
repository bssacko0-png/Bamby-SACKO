/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Initialize Gemini Client
// Using process.env.GEMINI_API_KEY from Settings > Secrets
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is not defined. AI customization features will run in mock elegant response mode.");
}

// API Routes
app.post("/api/pitch", async (req, res) => {
  const { brandName, collectionTheme, selectedDesign, targetModel, runwaySeason, marketingFocus } = req.body;

  if (!brandName || !selectedDesign) {
    return res.status(400).json({ error: "Missing required parameters: brandName and selectedDesign details are required." });
  }

  // Robust prompt for Haute Couture marketing and creative direction
  const prompt = `
    En tant que Directeur Créatif Haute Couture Senior et Consultant Stratégique en Marketing Digital pour la créatrice avant-gardiste "Bamby", 
    co-crée un dossier d'alignement artistique et marketing sur mesure pour présenter la création suivante à une grande maison de luxe.

    --- DÉTAILS DE LA CRÉATION DE BAMBY ---
    Nom du Chef d'Œuvre: ${selectedDesign.title} (${selectedDesign.conceptName})
    Type: ${selectedDesign.type}
    Inspiration Originale: ${selectedDesign.inspiration}
    Matériaux Nobles: ${selectedDesign.materials?.join(", ")}
    Heures d'Atelier Requises: ${selectedDesign.manufacturingTime}
    Contexte Artistique: ${selectedDesign.artContext}

    --- DOSSIER DE LA MAISON DE LUXE CIBLE ---
    Maison Cible: ${brandName}
    Thème de la Future Collection Runway: ${collectionTheme || "Non spécifié, créer un thème haute couture avant-gardiste complémentaire"}
    Saison du Show: ${runwaySeason || "Automne/Hiver 2026"}
    Top-Modèle Vedette Sélectionnée: ${targetModel || "Une mannequin à démarche hautement sculpturale"}
    Priorité Stratégique Marketing: ${marketingFocus || "Inspiration artistique et prestige numérique"}

    Génère un retour ultra-professionnel, poétique, séduisant et précis sous forme d'un dossier d'alignement. Tout le texte doit être rédigé dans un français raffiné de l'industrie du luxe (ton haute couture, inspiré, convaincant).

    Le résultat doit être structuré de manière rigoureuse dans les sections suivantes :
    1. "conceptFit" : Une synergie conceptuelle expliquant pourquoi l'univers artistique de Bamby et cette pièce spécifique s'intègrent organiquement dans l'identité de la maison cible et l'axe créatif de leur défilé.
    2. "customizationBrief" : Une notice technique de customisation haute couture. Recommande des adaptations mineures de matières ou d'accessoires sur la création pour renforcer l'ADN de la maison (par exemple, ajouter du fil d'or, patiner un métal, ou modifier les voilages) pour correspondre au show.
    3. "stylingGuide" : Le guide de stylisme du défilé. Décris comment la top-modèle (${targetModel}) doit porter l'outfit (coiffure minimaliste, maquillage texturé, démarche athlétique ou théâtrale, effets d'ombres ou projecteurs spécifiques lors de son passage sur le podium).
    4. "commercialPitch" : Un argumentaire de marketing digital d'élite pour convaincre la direction artistique et commerciale de la marque de licencier ce concept pour sa campagne digitale virale ou son look de clôture hautement médiatisé.
    5. "curatedTitle" : Un nom de projet créatif chic en 3 ou 4 mots qualifiant cette co-création éphémère (ex: "L'Ombre du Prisme Doré").

    Rends uniquement un objet JSON correspondant au schéma demandé.
  `;

  if (!ai) {
    // Elegant fallback simulation if API key is not yet present in the workspace
    const curatedTitle = `L'ŒUVRE HYBRIDE : ${brandName.toUpperCase()} x BAMBY`;
    return res.json({
      curatedTitle: curatedTitle,
      conceptFit: `L'univers singulier développé par Bamby pour "${selectedDesign.title}" s'aligne d'une manière absolument organique avec la sensibilité artistique de ${brandName}. En s'appuyant sur le thème "${collectionTheme || 'Art & Silhouette'}", nous proposons une résonance subtile entre la rigueur esthétique de la maison et la texture vivante de la pièce, créant une narration puissante sous les éclairages du podium.`,
      customizationBrief: `Pour ce défilé ${runwaySeason}, nous suggérons d'intégrer de légers ornements spécifiques en harmonie avec les ateliers de ${brandName} : une patine oxydée sur commande ou des lisières renforcées de fil d'or mat de manière à faire vibrer la matière brute face aux caméras haute définition.`,
      stylingGuide: `La top-modèle ${targetModel} portera la création avec un port altier et théâtral. Les cheveux seront tirés en un chignon sculptural lissé à l'effet mouillé, le regard discrètement enveloppé de pigments minéraux assortis. Une marche rythmée et géométrique captera les reflets froids des projecteurs.`,
      commercialPitch: `Cette alliance artistique représente un levier de marketing web à fort impact d'engagement. En éditant un contenu digital exclusif ('Behind-The-Savoir-Faire') documentant la rencontre entre l'atelier de Bamby et les artisans de ${brandName}, la campagne digitale générera un contenu viral de prestige parfait pour le rayonnement éditorial international de la marque.`
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["conceptFit", "customizationBrief", "stylingGuide", "commercialPitch", "curatedTitle"],
          properties: {
            conceptFit: {
              type: Type.STRING,
              description: "Conceptual alignment and synergy brief between Bamby's work, the house, and collection theme."
            },
            customizationBrief: {
              type: Type.STRING,
              description: "Haut couture technical modifications or accents advised for the runway show."
            },
            stylingGuide: {
              type: Type.STRING,
              description: "Styling directive: hair, makeup, lighting design, and model delivery instructions."
            },
            commercialPitch: {
              type: Type.STRING,
              description: "High-end brand marketing appeal and digital strategy value proposition."
            },
            curatedTitle: {
              type: Type.STRING,
              description: "Chic and evocative project or collaboration campaign title (e.g., 'Symphonie Temporelle')."
            }
          }
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("No text response returned from Gemini API");
    }

    const payload = JSON.parse(textOutput.trim());
    return res.json(payload);
  } catch (error: any) {
    console.error("Gemini API Error in /api/pitch:", error);
    return res.status(500).json({
      error: "Une erreur est survenue lors de l'alignement créatif avec l'IA.",
      details: error.message,
      fallback: {
        curatedTitle: `ATELIER BAMBY x ${brandName.toUpperCase()}`,
        conceptFit: `L'alliance créative de Bamby avec la maison ${brandName} se matérialise dans une résonance de formes raffinées, adaptées à la thématique de défilé sollicitée.`,
        customizationBrief: `Ajustement de finitions métalliques ou surpiqûres ton sur ton par les artisans couturiers de la maison.`,
        stylingGuide: `Sublimation scénique incarnée par ${targetModel} sous une lumière crépusculaire rasante.`,
        commercialPitch: `Une narration transmédia alliant l'intimité de l'atelier indépendant au retentissement médiatique global de la marque.`
      }
    });
  }
});

// Vite Middleware for client frontend assets
async function startWebBackend() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Brand Hub Server operating on http://0.0.0.0:${PORT}`);
  });
}

startWebBackend().catch((err) => {
  console.error("Fatal exception during server compilation:", err);
});

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum CreativeType {
  OUTFIT = "outfit",
  ART = "art",
  SCULPTURE = "sculpture"
}

export interface AcquisitionTier {
  id: string;
  name: string;
  price: string;
  rights: string;
  description: string;
}

export interface HauteCoutureDesign {
  id: string;
  title: string;
  imageUrl: string;
  type: CreativeType;
  conceptName: string;
  releaseYear: string;
  description: string;
  inspiration: string;
  materials: string[];
  manufacturingTime: string;
  suggestedModels: string[];
  suggestedHouses: string[];
  acquisitionTiers: AcquisitionTier[];
  artContext: string;
}

export interface CreativeBrief {
  brandName: string;
  collectionTheme: string;
  selectedDesignId: string;
  targetModel: string;
  runwaySeason: string;
  marketingFocus: string;
}

export interface GeminiPitchResult {
  conceptFit: string;
  customizationBrief: string;
  stylingGuide: string;
  commercialPitch: string;
  curatedTitle: string;
}

export interface CustomProposal {
  id: string;
  designId: string;
  brandName: string;
  scoutName: string;
  scoutEmail: string;
  brandLiaison: string;
  selectedTierId: string;
  targetModel: string;
  customBrief: string;
  offeredBudget: string;
  rightsDuration: string;
  signatureData?: string; // Base64 signature
  signatureName?: string;
  submittedAt: string;
  status: "Draft" | "Pending Review" | "Acquisition Approved" | "Negotiation Open";
}

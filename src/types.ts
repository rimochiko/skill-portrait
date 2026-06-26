/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MasterBasicInfo {
  name: string;
  subtitle: string;
  motto: string;
  mbti: string;
  mbtiDescription: string;
  realName: string;
  portraitTitle: string;
  archetypes: string[];
  expertise: string;
  firstReaction: string;
  worstFailure: string;
  collateralDamage: string;
}

export interface DossierPart1 {
  whoIsThis: string;
  description: string;
  constitution: string;
  howItWorks: string;
  representativeAction: string;
  representativeItems: string[];
  likes: string[];
  dislikes: string[];
}

export interface AttributeScore {
  name: string;
  score: number;
  description: string;
}

export interface RenownInfo {
  tier: string;
  note: string;
}

export interface DossierPart2 {
  worldViewHeader: string;
  worldView: string;
  coreBeliefs: string[];
  throne: string;
  scores: AttributeScore[];
  antidotes?: string[]; // things like instant satisfaction/improv
  attentionIntro: string;
  attentionFocus: {
    id: string;
    title: string;
    description: string;
  }[];
  judgmentPath: string;
  judgmentTags: string[];
  implicitAssumptions: string;
  fearAndDefense: {
    fears: string[];
    defense: string;
  };
  shadowPersona: string;
  shadowWarning: string;
}

export interface DossierPart3 {
  intro: string;
  whenToSummon: string[];
  whenNotToSummon: string[];
  goodQuestion: {
    scenario: string;
    question: string;
    description: string;
  };
  badQuestion: {
    scenario: string;
    question: string;
    description: string;
  };
  questionGuideIntro: string;
  questionComparisonDesc: string;
  collaborationTips: string[];
  boundarySignals: string[];
  counterSpellIntro: string;
  counterSpells: {
    trigger: string;
    spell: string;
  }[];
  consequences: {
    transformation: string;
    gifts: string[];
    losses: string[];
    closingSummary: string;
  };
}

export interface MasterDossier {
  id: string;
  imageSeed: string;
  useCase: {
    id: string;
    label: string;
  };
  sourceUrl?: string;
  portraitImage?: string;
  renown?: RenownInfo;
  accentColor: string; // gold hex or custom tailwind color
  basic: MasterBasicInfo;
  part1: DossierPart1;
  part2: DossierPart2;
  part3: DossierPart3;
}

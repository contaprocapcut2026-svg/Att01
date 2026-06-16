/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  category: "introducao" | "desenvolvimento" | "conclusao";
  text: string;
  bulletPoints: string[];
  imageUrl?: string;
  widgetType?: "chat_simulator" | "laser_sim" | "waiter_sim" | "silence_sim" | "quiz" | "sources";
  accentColor: string; // Tailwind class like "text-cyan-400" or custom color
  accentBg: string; // Tailwind class
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CustomizationSettings {
  languageStyle: "teen" | "scholarly";
  theme: "neon-cyber" | "slate-minimal" | "cosmic-purple" | "emerald-bio";
  autoPlay: boolean;
  playSpeed: number; // in seconds
  soundEffects: boolean;
  backgroundMusic: boolean;
}

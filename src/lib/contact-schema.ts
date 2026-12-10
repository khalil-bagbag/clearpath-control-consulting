import { z } from "zod";

export const CONTACT_SUBJECTS = [
  "Pilotage de la performance",
  "Budget et prévisions",
  "Coûts et marges",
  "Contrôle de gestion à temps partagé",
  "Autre demande",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom.").max(120),
  company: z.string().trim().max(160),
  email: z.string().trim().email("Indiquez une adresse e-mail valide.").max(200),
  phone: z.string().trim().max(40),
  subject: z.enum(CONTACT_SUBJECTS),
  message: z.string().trim().min(10, "Décrivez votre besoin en quelques mots.").max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;

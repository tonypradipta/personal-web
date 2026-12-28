export interface ExperienceItem { id: string; year: string; role: string; company?: string; description: string; images?: string[] }
export interface ProjectView { image: string; caption: string }
export interface Project { id: string; title?: string; category?: 'Full-Stack' | 'Front-End' | 'UI/UX' | 'Landing Page'; role?: string; description?: string; summary?: string[]; highlights?: string[]; tech?: string[]; image?: string; fullPage?: string; views?: ProjectView[]; url?: string }
export interface Profile { photo: string; cv?: string; cvIndonesian?: string; email: string; socials: { label: 'GitHub' | 'LinkedIn' | 'Instagram' | 'WhatsApp'; href?: string }[] }

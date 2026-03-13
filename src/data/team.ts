export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photo: string;
  skills: string[];
  linkedin?: string;
  github?: string;
}

export const team: TeamMember[] = [
  {
    name: "Alejandro Tinya",
    role: "Lead Developer & Architect",
    bio: "Especialista en arquitecturas web de alto rendimiento y automatización de procesos industriales.",
    photo: "https://i.pinimg.com/736x/af/ea/df/afeadfb896d2b984f3300db577039bcf.jpg",
    skills: ["Astro", "React", "Node.js", "AppScript"],

 
  },
  {
    name: "María Garcia",
    role: "UX/UI Designer",
    bio: "Enfocada en crear interfaces persuasivas bajo el modelo AIDA para maximizar la conversión B2B.",
    photo: "https://i.pinimg.com/736x/36/70/ca/3670ca173dce942570e4c340d9323a3a.jpg",
    skills: ["Figma", "Design Systems", "Webflow", "Tailwind"],

  },
];

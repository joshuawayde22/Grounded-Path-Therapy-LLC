export const site = {
  name: "Grounded Path Therapy, PLLC",
  legalName: "Grounded Path Therapy, PLLC",
  clinician: "Joshua Koch",
  credential: "LMFTA, Certified Life Coach",
  email: "JoshuaKoch@groundedpaththerapy.org",
  url: "https://groundedpaththerapy.org",
  ogImage: "/images/josh-headshot-square.jpg",
  tagline:
    "Understanding your patterns. Strengthening your relationships. Finding your own direction.",
  supporting:
    "Compassionate, collaborative therapy for individuals, couples, and families navigating life’s challenges and changes.",
  consultationCta: "Schedule a consultation",
  consultationFee: "$25",
  sessionFee: "$160",
} as const;

export const navLinks = [
  { href: "/approach", label: "Approach" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/resources", label: "Resources" },
  { href: "/contact", label: "Contact" },
] as const;

export const pillars = [
  {
    title: "Build Self-Awareness",
    description:
      "Notice the patterns that shape how you think, feel, and respond—without judgment.",
    color: "bg-sage",
    icon: "leaf" as const,
  },
  {
    title: "Strengthen Relationships",
    description:
      "Stay connected while speaking from your own values, needs, and boundaries.",
    color: "bg-rose",
    icon: "heart" as const,
  },
  {
    title: "Navigate Life Transitions",
    description:
      "Meet change with clarity when old roles and expectations no longer fit.",
    color: "bg-sky",
    icon: "mountains" as const,
  },
  {
    title: "Develop Lasting Change",
    description:
      "Turn insight into practice—communication, boundaries, and steadier choices.",
    color: "bg-gold",
    icon: "sun" as const,
  },
] as const;

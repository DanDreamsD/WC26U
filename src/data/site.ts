export type SocialNetwork = "Instagram" | "Facebook" | "LinkedIn";

export interface SocialLink {
  label: SocialNetwork;
  href: string;
}

export const site = {
  name: "CEIISE",
  organizer: "IISE UNSA",
  university: "Universidad Nacional de San Agustín de Arequipa",
  email: "epii_iise618@unsa.edu.pe",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/iise.unsa" },
    { label: "Facebook", href: "https://www.facebook.com/iiseunsa" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/iise-unsa-618" },
  ] as SocialLink[],
};

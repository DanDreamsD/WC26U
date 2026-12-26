type LogoAsset = {
  name: string;
  logo: string;
};

const loadImages = (modules: Record<string, unknown>): string[] =>
  Object.values(modules) as string[];

const loadLogos = (modules: Record<string, unknown>): LogoAsset[] =>
  Object.entries(modules).map(([path, logo]) => ({
    name:
      path
        .split("/")
        .pop()
        ?.replace(/\.[^.]+$/, "") ?? "LOGO",
    logo: logo as string,
  }));

export const edition2026Photos = loadImages(
  import.meta.glob("../assets/ediciones/2026/*.{png,jpg,jpeg,svg,webp}", {
    eager: true,
    import: "default",
  }),
);

export const pastEditionPhotos = loadImages(
  import.meta.glob("../assets/ediciones/anteriores/*.{png,jpg,jpeg,svg,webp}", {
    eager: true,
    import: "default",
  }),
);

const allianceLogos = loadLogos(
  import.meta.glob("../assets/logos/alianzas/*.{png,jpg,jpeg,svg}", {
    eager: true,
    import: "default",
  }),
);

const companyLogos = loadLogos(
  import.meta.glob("../assets/logos/empresas/*.{png,jpg,jpeg,svg}", {
    eager: true,
    import: "default",
  }),
);

export const alianzas = [...allianceLogos, ...companyLogos];

export type LogoAsset = {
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

export const alianzas = loadLogos(
  import.meta.glob("../assets/logos/web/alianzas/*.webp", {
    eager: true,
    import: "default",
  }),
);

export const empresas = loadLogos(
  import.meta.glob("../assets/logos/web/empresas/*.webp", {
    eager: true,
    import: "default",
  }),
);

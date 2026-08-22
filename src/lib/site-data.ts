export const site = {
  name: "Fieldmark Atelier",
  motto: "…performance with style",
  tagline: "We design and build modern structures",
  email: "info@fieldmarkatelier.com",
  phone: "0704 466 7788",
  phoneHref: "tel:+2347044667788",
  address: "4 Kolo Street, Kado Estate, Abuja — Nigeria",
  facebook: "https://www.facebook.com/fieldmarkatelier/",
  year: 2026,
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Our Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/projects", label: "Projects" },
  { to: "/projects/new", label: "New Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export const services = [
  {
    slug: "real-estate-development",
    title: "Real Estate Development",
    icon: "building",
    code: "SVC-01",
    summary:
      "From land to envelope. We take sites in Abuja from brief to handover, with the glazed skin treated as structure — not a finish applied at the end.",
    body: "Development here means controlling the joint between plot, programme, and climate. We assemble the team, lock the envelope early, and keep the client in the room for every material decision that will still be visible in ten years.",
  },
  {
    slug: "construction",
    title: "Construction",
    icon: "hammer",
    code: "SVC-02",
    summary:
      "Site work with the same care as the drawings. Setting-out, glazing bars, and waterproofing are held to the millimetre the drawings asked for.",
    body: "We build what we specify. Concrete is poured against a grid that the glass already knows. No covering-up of sloppy junctions — the joint is designed, then executed.",
  },
  {
    slug: "investment",
    title: "Investment",
    icon: "chart",
    code: "SVC-03",
    summary:
      "Quiet land and building positions in Abuja’s established districts. Structured for clients who prefer a building they understand to a brochure they don’t.",
    body: "We do not sell air. Investment with Fieldmark is a named plot, a named envelope, and a named programme — residences, small mixed-use, and gated infill in Kado, Maitama, Jabi, and Guzape.",
  },
  {
    slug: "remodelling",
    title: "Remodelling",
    icon: "pencil",
    code: "SVC-04",
    summary:
      "Opening existing houses to light. New glass where the wall was doing no work; shade where the sun was.",
    body: "Most of Abuja’s housing stock was built as a box with punched windows. We cut, frame, and glaze — replacing dark rooms with a courtyard, a corner, or a full-height garden wall — without theatrical demolition.",
  },
  {
    slug: "infrastructure",
    title: "Infrastructure",
    icon: "layers",
    code: "SVC-05",
    summary:
      "Roads, drainage, and services that let a plot become a place. Specified as carefully as the house that sits on them.",
    body: "A glass house on a flooded plot is a failure. We coordinate civil works, power, and water so the building’s first day of occupation is ordinary — which is the point.",
  },
] as const;

export const values = [
  {
    title: "Integrity",
    copy: "A joint that is drawn is a joint that is built. We do not specify what we will not stand beside on site.",
  },
  {
    title: "Partnership",
    copy: "Clients, consultants, and trades in one room. The envelope is a shared problem, not a sequence of hand-offs.",
  },
  {
    title: "Excellence",
    copy: "Quiet work, held to a high line. The standard is whether we would live with the detail ourselves.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Brief",
    copy: "How the house is used, not how it photographs. Rooms, climate, budget, and the view that actually matters.",
  },
  {
    step: "02",
    title: "Site",
    copy: "Orientation, laterite, drainage, neighbours, and the tree that stays. The plot writes the first drawing.",
  },
  {
    step: "03",
    title: "Envelope",
    copy: "Glass, shade, and mass, designed as one. Glazing bars set before interiors are decorated.",
  },
  {
    step: "04",
    title: "Build",
    copy: "Setting-out on the grid the glass already knows. Site visits that look at junctions, not just progress photos.",
  },
  {
    step: "05",
    title: "Handover",
    copy: "A building that works on a 40-degree afternoon. Keys, manuals, and a fabric that can be maintained.",
  },
] as const;

export type ProjectStatus = "completed" | "in-progress" | "upcoming";
export type ProjectTypology = "Residence" | "Mixed-use" | "Envelope" | "Infrastructure";

export type Project = {
  slug: string;
  code: string;
  location: string;
  year: string;
  title: string;
  status: ProjectStatus;
  typology: ProjectTypology;
  area: string;
  service: string;
  summary: string;
  body: string;
  image: string;
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: "kado-courtyard",
    code: "PRJ-014",
    location: "KADO",
    year: "2026",
    title: "Courtyard House, Kado Estate",
    status: "in-progress",
    typology: "Residence",
    area: "640 m²",
    service: "Real Estate Development",
    summary:
      "A glass pavilion around a still court, laterite walls holding the heat out and the garden in.",
    body: "On a deep plot in Kado Estate, the house turns inward. Living rooms face a shallow water court; bedrooms take the quieter garden. Structural glazing sits in dark aluminium bars on a poured-concrete plinth. Shade is provided by the walls, not by film on the glass.",
    image: "/images/garden.jpg",
    gallery: ["/images/garden.jpg", "/images/living.jpg", "/images/kitchen.jpg", "/images/bedroom-linen.jpg"],
  },
  {
    slug: "asokoro-pavilion",
    code: "PRJ-007",
    location: "ASOKORO",
    year: "2024",
    title: "Garden Pavilion, Asokoro",
    status: "completed",
    typology: "Residence",
    area: "420 m²",
    service: "Construction",
    summary:
      "A diplomatic residence opened to its garden with a full-height glazed pavilion, set behind existing walls.",
    body: "The brief was light without exposure. We kept the perimeter wall and cut a new pavilion into the garden side: three bays of structural glass, a thin roof, and a floor that continues the terrace stone. Evenings, the interior reads as one warm room from the lawn.",
    image: "/images/dusk-house.jpg",
    gallery: ["/images/dusk-house.jpg", "/images/living-pool.jpg", "/images/interior-bed.jpg", "/images/kitchen-2.jpg"],
  },
  {
    slug: "wuse-volume",
    code: "PRJ-009",
    location: "WUSE II",
    year: "2025",
    title: "Corner Volume, Wuse II",
    status: "completed",
    typology: "Mixed-use",
    area: "1,180 m²",
    service: "Real Estate Development",
    summary:
      "A small mixed-use building: glass at the ground for a gallery, warm stone above for two apartments.",
    body: "A tight urban corner. The ground floor is fully glazed so the gallery can work after dark; the apartments above are mass and shade, with a single horizontal window per room. The two registers meet at a shadow gap, not a cornice.",
    image: "/images/dusk-volume.jpg",
    gallery: ["/images/dusk-volume.jpg", "/images/architecture.jpg", "/images/night.jpg", "/images/workspace.jpg"],
  },
  {
    slug: "jabi-townhouses",
    code: "PRJ-016",
    location: "JABI",
    year: "2026",
    title: "Lakeside Townhouses, Jabi",
    status: "upcoming",
    typology: "Residence",
    area: "8 × 310 m²",
    service: "Investment",
    summary:
      "Eight terrace houses facing the lake, each with a glazed garden room and a shared mews behind.",
    body: "A quiet terrace, not a gated spectacle. Each house has a garden room in structural glass at the rear, bedrooms above, and a mews court for cars that never faces the water. Construction is scheduled to break ground after rains.",
    image: "/images/townhouses-dusk.jpg",
    gallery: ["/images/townhouses-dusk.jpg", "/images/townhouse.jpg", "/images/townhouses-row.jpg", "/images/kitchen-long.jpg"],
  },
  {
    slug: "katampe-villas",
    code: "PRJ-018",
    location: "KATAMPE",
    year: "2027",
    title: "Hillside Villas, Katampe",
    status: "upcoming",
    typology: "Residence",
    area: "5 × 520 m²",
    service: "Real Estate Development",
    summary:
      "Five villas stepping down the Katampe slope, glass envelopes looking across the plateau.",
    body: "Long horizontal volumes, dark stone, and glass on the downhill face. Each villa takes a terrace of its own so no house looks into another. The civil works — retaining, drainage, the shared drive — are the project as much as the houses.",
    image: "/images/villa-pool.jpg",
    gallery: ["/images/villa-pool.jpg", "/images/hero-alt.jpg", "/images/night-glass.jpg", "/images/bedroom-view.jpg"],
  },
  {
    slug: "guzape-terrace",
    code: "PRJ-012",
    location: "GUZAPE",
    year: "2025",
    title: "Terrace Duplex, Guzape",
    status: "completed",
    typology: "Residence",
    area: "380 m²",
    service: "Construction",
    summary:
      "A four-bedroom terrace opened at the rear with a glass elevation onto a walled garden.",
    body: "The street elevation stays reserved. The garden elevation is the building: two storeys of glazing, a thin steel edge, and a floor that runs out as a terrace. A laterite boundary wall does the privacy work so the glass can stay clear.",
    image: "/images/luxury-home.jpg",
    gallery: ["/images/luxury-home.jpg", "/images/kitchen-forest.jpg", "/images/bedroom.jpg", "/images/living.jpg"],
  },
  {
    slug: "maitama-envelope",
    code: "PRJ-011",
    location: "MAITAMA",
    year: "2025",
    title: "Facade Retrofit, Maitama",
    status: "completed",
    typology: "Envelope",
    area: "210 m² facade",
    service: "Remodelling",
    summary:
      "An existing house re-skinned on the garden side. New glazing bars, the old rooms kept, the heat taken by shade, not film.",
    body: "We did not rebuild the house. We replaced a wall of punched windows with a structural-glass garden elevation, added an external shade blade, and left the rooms where they were. The client kept their furniture. The afternoon light changed.",
    image: "/images/architecture.jpg",
    gallery: ["/images/architecture.jpg", "/images/concrete.jpg", "/images/facade.jpg", "/images/kitchen-2.jpg"],
  },
  {
    slug: "kado-civil",
    code: "PRJ-008",
    location: "KADO",
    year: "2024",
    title: "Estate Civil Works, Kado",
    status: "completed",
    typology: "Infrastructure",
    area: "1.4 ha",
    service: "Infrastructure",
    summary:
      "Roads, drainage, and services for a small estate — the unglamorous work that lets the houses sit dry.",
    body: "A plot is not a site until water knows where to go. We laid the roads, the drains, and the power spine for a handful of houses on Kolo Street’s wider holding, then handed the plots over ready for envelopes.",
    image: "/images/concrete.jpg",
    gallery: ["/images/concrete.jpg", "/images/architecture.jpg", "/images/workspace.jpg", "/images/garden.jpg"],
  },
];

export const featuredSlugs = ["kado-courtyard", "asokoro-pavilion", "wuse-volume"] as const;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsByStatus(status: ProjectStatus) {
  return projects.filter((p) => p.status === status);
}

export const statusLabel: Record<ProjectStatus, string> = {
  completed: "Completed",
  "in-progress": "On site",
  upcoming: "Upcoming",
};

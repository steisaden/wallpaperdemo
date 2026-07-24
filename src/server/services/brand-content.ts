export interface Chapter {
  slug: string;
  index: string;
  title: string;
  line: string;
  body: string;
  range: string;
  detail: string;
  specifications: Array<{ label: string; value: string }>;
}

export const chapters: Chapter[] = [
  {
    slug: "material",
    index: "01",
    title: "Material",
    line: "It begins with the grain.",
    body:
      "Before there is pattern, there is paper: long cellulose fibres, mineral ground and pigment held at the edge of absorption.",
    range: "0–20%",
    detail:
      "The opening stays deliberately quiet. Paper texture and wet coral pigment provide the first proof that this collection begins as a physical object, not a flat digital surface.",
    specifications: [
      { label: "Surface", value: "Textured cellulose" },
      { label: "Print character", value: "Visible fibre + absorbed edge" },
      { label: "Finish", value: "Low sheen with metallic detail" }
    ]
  },
  {
    slug: "illustration",
    index: "02",
    title: "Illustration",
    line: "Drawn to refuse the ordinary.",
    body:
      "An engraved line becomes a feather. Flat print gathers just enough dimension to expose the hand behind the repeat.",
    range: "20–45%",
    detail:
      "The crane is treated as a drawn construction throughout. Depth clarifies the illustration’s making without turning the artwork into a realistic animal scene.",
    specifications: [
      { label: "Line", value: "Charcoal engraved contour" },
      { label: "Palette", value: "Coral · ivory · emerald" },
      { label: "Highlight", value: "Restrained burnished gold" }
    ]
  },
  {
    slug: "world-within",
    index: "03",
    title: "The World Within",
    line: "Every wall contains a wilderness.",
    body:
      "Cranes, winged cats, palms and tiny constellations occupy one coherent repeat—dense, strange and composed.",
    range: "45–70%",
    detail:
      "The centre of the film gets the least interface coverage. Layered parallax and the running cat carry the eye forward while every motif remains visibly part of one repeating printed world.",
    specifications: [
      { label: "Collection", value: "Nocturne Menagerie" },
      { label: "Hero colourway", value: "Coral / Emerald" },
      { label: "Coordinating wall", value: "Rose / Pale Crane" }
    ]
  },
  {
    slug: "installation",
    index: "04",
    title: "Installation",
    line: "Made to meet perfectly.",
    body:
      "The illustrated world compresses into ink. A nearly invisible seam turns spectacle back into exacting craft.",
    range: "70–88%",
    detail:
      "Registration is the quiet technical climax. The page echoes it with rules, aligned metadata and chapter marks rather than decorative interface chrome.",
    specifications: [
      { label: "Repeat", value: "Straight match" },
      { label: "Alignment", value: "Registered at panel seam" },
      { label: "Specification", value: "Confirm against production sample" }
    ]
  },
  {
    slug: "transformation",
    index: "05",
    title: "Transformation",
    line: "Change the room’s character.",
    body:
      "Pattern leaves the page and becomes architecture—emerald millwork, ivory ceramic, brass and crystal held together by one fearless wall.",
    range: "88–100%",
    detail:
      "The room reveal is the portfolio proof: the repeat survives scale, corners, changing light and a coordinated second wall without surrendering its character.",
    specifications: [
      { label: "Room", value: "Boutique interior study" },
      { label: "Joinery", value: "Deep emerald lacquer" },
      { label: "Metal", value: "Aged brass" }
    ]
  }
];

export const reconstructionPrompt = `Single continuous 14-second extreme-macro cinematic journey beginning inside the textured cellulose fibers of premium wallpaper beneath a pool of wet coral-colored pigment. The camera moves steadily forward as the pigment travels through the paper grain, separating into precise illustrated lines of emerald, ivory, magenta and burnished gold. Microscopic ink edges, natural fiber variation and subtle metallic highlights remain physically visible.

Continuing uninterrupted, the camera follows an engraved line as it becomes the feather of an original illustrated crane. The flat print gradually acquires delicate dimensional depth while preserving the graphic, hand-drawn character of the artwork. The crane’s wing rises from the paper surface and sweeps past the lens, revealing an extraordinary miniature world contained within the pattern: white cranes moving between oversized botanical leaves, spotted winged cats leaping across coral skies, curling palms, celestial emblems and tiny gold stars.

The camera flies through this dense illustrated world with strong layered parallax, passing beneath feathers, between tropical foliage and alongside a running spotted cat whose movement guides the journey forward. Every creature remains part of one coherent original repeating composition rather than becoming a realistic animal scene.

The camera then follows a curling leaf toward the edge of the wallpaper panel. The dimensional illustrated world compresses smoothly back into perfectly registered printed ink as the lens glides across an almost invisible wallpaper seam. The perspective gradually expands from extreme macro to architectural scale, revealing the print installed across the walls of a dramatic boutique interior.

The camera continues through the completed room, passing dark emerald millwork, a sculptural ivory basin, aged brass fixtures, jewel-toned upholstery and a glowing crystal pendant whose reflections move across the wallpaper. It curves around a corner to reveal a second coordinated wall featuring oversized pale cranes against a softly textured rose ground.

The sequence ends in a composed wide view showing how the fearless print transforms the entire room into an immersive, character-rich environment. The wallpaper remains the unmistakable visual hero.

Ultra-realistic premium interior and material cinematography blended with sophisticated dimensional illustration, original maximalist pattern design, physically accurate paper fibers, pigment absorption, metallic ink, print registration, wallpaper seams, plaster, lacquered wood, brass and crystal. Coral, emerald, ivory, magenta and restrained gold palette, warm directional lighting, refined shadow detail, strong forward parallax, smooth macro-to-architectural scale progression, seamless one-take camera movement, constant measured speed, perfect temporal consistency, no cuts, no transitions, no speed ramps, no copied artwork, no recognizable trademarks, no random pattern changes, no duplicated animals, no malformed creatures, no shifting room geometry, no visible installers, no text, no logos, luxury design-editorial quality, IMAX-level photorealism.`;

export const promptMeta = {
  suppliedTreatmentDuration: "14 seconds",
  sourceDuration: "10.03 seconds",
  sourceResolution: "1920 × 1080",
  sourceFrameRate: "60 fps",
  sourceCodec: "H.264 / AAC",
  deliverySize: "15.3 MB",
  deliveryProfile: "H.264 · 60 fps · keyframe every 0.2 seconds",
  sourcePath:
    "/Volumes/toshiba/downloads/website_videos/wallpaper_video_website_60fps.mp4"
};

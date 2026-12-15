/*
  ============================================================
  YOUR CAD PROJECTS: this is the only file you need to edit.
  ============================================================

  Each project is one block between { and }. Fill in the text,
  drop your images into that project's folder (cad/projects/project-1/ etc.),
  and set  show: true  when it is ready to go live.

  - Projects with show: false are hidden on the live site.
    To preview them, open  https://markmatejcek.github.io/cad/?preview
  - Leave any optional field as ""  (or [] for lists) and it is simply skipped.
  - Keep the quotes and the commas at the end of each line.
  - Full step-by-step instructions are in README.md at the top of the repo.
*/


/*
  DRAFTS: anything in [square brackets] is a question for you. Replace it
  (and remove the brackets), and correct anything that doesn't match what you did.
*/

window.PROJECTS = [
  {
    show: false,
    folder: "projects/project-1",
    title: "Pencil Sharpener",
    tagline: "A working desktop pencil sharpener: a multi-part assembly with several moving components.",
    category: "Mechanical assembly",
    credit: "Modeled by me following a 10-part YouTube tutorial series.",
    creditUrl: "https://www.youtube.com/watch?v=ZBRiefMZTgQ&list=PLmA_xUT-8UlIywQR5Sy-GhOD4vCXJt2wm",
    hero: "hero.jpg",
    heroAlt: "Rendered pencil sharpener with a clear upper housing showing the mechanism inside",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH90d2dQT28d5b6028119bb0f91e667aee80?mode=embed",
    turntable: "",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "A pencil sharpener packs a lot into a small housing: the mechanism inside has to fit together and move correctly, and the shell around it has to be hollowed and shaped to hold everything.",
    approach: "This was an extensive project: a 10-part tutorial series that took me about 15 hours to complete. I built it from many components connected with several different types of joints, and I used extrude in new ways, using cut operations to remove material and shape the parts.",
    tools:    ["Components", "Multiple joint types", "Extrude & cut", "Assemblies"],
    customerValue: "Even a small consumer product is a full assembly of parts that must fit and move together, and Fusion lets a team build and check all of it in one model."
  },

  {
    show: false,
    folder: "projects/project-2",
    title: "V6 Engine",
    tagline: "A multi-part V6 car engine assembly with moving internals.",
    category: "Complex assembly",
    credit: "Modeled by me following a YouTube tutorial.",
    creditUrl: "https://www.youtube.com/watch?v=HFgA1k3GR6E",
    hero: "hero.jpg",
    heroAlt: "Rendered V6 engine assembly",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf33e645d041a634b0?mode=embed",
    turntable: "turntable.mp4",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "An engine is one of the hardest things to model: dozens of parts have to fit together and move in time with each other, from the crankshaft and pistons to the heads, intake and covers.",
    approach: "I built the engine part by part and organized it into components, then connected the moving parts with joints so the crankshaft drives the pistons.\n\nThe hardest part was getting the engine to move: conflicting joints locked the mechanism, and troubleshooting them one by one taught me how Fusion's joints really work together.",
    tools:    ["Components & joints", "Motion links", "Render workspace"],
    customerValue: "Joints and motion show how parts move together on screen, so a team finds conflicts and fit problems in the software, the way I did, before paying for a prototype."
  },

  {
    show: false,
    folder: "projects/project-3",
    title: "C Clamp",
    tagline: "A working C clamp: frame, threaded screw, T-handle and swivel pad.",
    category: "Mechanism",
    credit: "Modeled by me following a YouTube tutorial.",
    creditUrl: "https://www.youtube.com/watch?v=7UfIEh2Gj3M",
    hero: "hero.jpg",
    heroAlt: "Rendered C clamp with its screw, T-handle and swivel pad",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf09d29437ecfd2e0e?mode=embed",
    turntable: "",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "A clamp is simple to look at, but every part has to fit and move together: the screw has to thread through the frame, the handle has to turn it, and the pad has to swivel at the tip.",
    approach: "I modeled the frame, screw, T-handle and swivel pad as separate components, added the threads, and connected the parts with joints so turning the handle drives the screw. It took me about an hour to model.\n\nAlong the way I learned the difference between modeled threads and cosmetic threads in Fusion, and when to use a revolute joint versus a cylindrical joint.",
    tools:    ["Components", "Threads (modeled vs. cosmetic)", "Revolute & cylindrical joints", "Assemblies"],
    customerValue: "Even everyday tools are assemblies of parts that must fit and move together, and Fusion lets a team check that before anything is made."
  },

  {
    show: false,
    folder: "projects/project-4",
    title: "Robotic Gripper",
    tagline: "A mechanical gripper whose linked jaws open and close together.",
    category: "Mechanism",
    credit: "Modeled by me following the Fusion 360 Mastery YouTube series.",
    creditUrl: "https://www.youtube.com/watch?v=gyNBQUTyX0w",
    hero: "hero.jpg",
    heroAlt: "Rendered robotic gripper with its jaws open",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf76397a527cda78c5?mode=embed",
    turntable: "turntable.mp4",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "A gripper only works if its linkages move exactly as intended: both jaws have to close together and stay aligned.",
    approach: "I modeled each link and jaw as its own component, connected them with joints so one input drives the whole mechanism, and checked the motion through its full range.\n\nIn this tutorial I learned how to create a motion study to animate the mechanism, and how to set motion limits so the jaws stop at fully open and fully closed.",
    tools:    ["Components", "Revolute & slider joints", "Motion links", "Joint motion limits", "Motion study"],
    customerValue: "A team can test how a mechanism moves digitally before building it, which saves prototype cycles."
  },

  {
    show: false,
    folder: "projects/project-5",
    title: "Miter Saw Stand",
    tagline: "A folding miter saw stand with sliding extension arms, workpiece supports and stops.",
    category: "Product assembly",
    credit: "I did not design this stand. I modeled it by following a 9-part YouTube tutorial series to practice assembly modeling.",
    creditUrl: "https://www.youtube.com/watch?v=OQzhOzoDCd0",
    hero: "hero.jpg",
    heroAlt: "Rendered miter saw stand with extension arms",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf5bd92f4f7e87487b?mode=embed",
    turntable: "",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "A miter saw stand has to support long workpieces, adjust to different lengths, and fold for transport, which means many sliding and pivoting parts in one product.",
    approach: "I built the stand as a set of sub-assemblies (the main stand, the slider arm, the roller pin, the workpiece support and the work stop) and brought them together into the full product, using joints for the parts that slide and pivot.\n\nThe tutorial was a 9-part series that took me about 30 hours, and I learned a lot about joints and assemblies along the way.",
    tools:    ["Sub-assemblies", "Components & joints", "Slider joints", "Render workspace"],
    customerValue: "Breaking a product into sub-assemblies is how real teams split up work and reuse designs, and Fusion keeps those pieces linked in one place."
  },

  {
    show: false,
    folder: "projects/project-6",
    title: "Universal Joint",
    tagline: "A universal joint that transmits rotation between two shafts set at an angle.",
    category: "Mechanism",
    credit: "Modeled by me following a YouTube tutorial.",
    creditUrl: "https://www.youtube.com/watch?v=Ov396tnDy4M",
    hero: "hero.jpg",
    heroAlt: "Rendered universal joint",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf551e0a765d564cc8?mode=embed",
    turntable: "",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "A universal joint passes rotation from one shaft to another when the two shafts meet at an angle. It is a classic mechanism, and it only works if the yokes and the center cross are aligned so everything turns together.",
    approach: "I modeled the two yokes, the center cross and the shafts as separate components, then connected them with joints so that turning one shaft drives the other through the cross, even with the shafts set at an angle.\n\nIn this tutorial I learned about checking for interference between parts and grounding components so the assembly moves correctly.",
    tools:    ["Components", "Revolute joints", "Grounding components", "Interference check", "Assemblies"],
    customerValue: "Fusion lets a team test how a mechanism moves before anything is machined, which catches fit and motion problems early."
  },

  {
    show: false,
    folder: "projects/project-7",
    title: "Three-Jaw Puller",
    tagline: "A three-jaw puller: turning the forcing screw draws the linked jaws in to pull a bearing or gear off a shaft.",
    category: "Mechanism",
    credit: "Modeled by me following a YouTube tutorial.",
    creditUrl: "https://www.youtube.com/watch?v=LZT2cJgJJyM",
    hero: "hero.jpg",
    heroAlt: "Rendered three-jaw puller with forcing screw and T-handle",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cfc686db83cf033755?mode=embed",
    turntable: "",
    drawings: [],
    screenshots: ["fusion-1.jpg"],
    problem:  "A puller has to grip a part from three sides at once and pull it straight off a shaft, so the jaws, links and forcing screw all have to move together.",
    approach: "I modeled the forcing screw, T-handle, center body, links and three jaws as separate components and connected them with joints, so the whole tool moves as one mechanism.\n\nIn this tutorial I learned about joints and how to set motion limits so each part only moves as far as it should.",
    tools:    ["Components", "Revolute joints", "Joint motion limits", "Threads", "Motion links"],
    customerValue: "A tool like this has to work the first time it's built. Simulating the motion in Fusion shows the mechanism works before any metal is cut."
  }
];

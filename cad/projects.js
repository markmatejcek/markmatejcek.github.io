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
    title: "Precision Cutter",
    tagline: "A benchtop cut-off saw driven by a ball screw on linear rails, built as a full assembly with drawings.",
    category: "Mechanical assembly",
    credit: "Modeled by me as the final project of the Udemy course Fusion: Start To Finish (2026 Edition).",
    hero: "hero.jpg",
    heroAlt: "Rendered precision cutter assembly with diamond cut-off wheel, motor and linear rail",
    viewer: "",
    turntable: "",
    drawings: ["drawing-1.png"],
    problem:  "Build a precision cutting machine that moves a diamond cut-off wheel smoothly and accurately across a workpiece. Like most real machines, it is mostly purchased parts: a ball screw, bearing supports, a linear rail, a motor and standard fasteners, combined with custom frame parts.",
    approach: "I modeled the custom frame and brackets, then brought in supplier models for the SFU1605 ball screw, BK-12 and BF-12 end supports, the SBR16 rail, leveling mounts and McMaster-Carr fasteners. I assembled them with joints so the carriage travels along the rail, then produced an assembly drawing of the finished machine.\n\n[Add one detail you're proud of, or one thing that was hard and how you solved it.]",
    tools:    ["Components & joints", "Supplier / McMaster-Carr parts", "Ball screw & linear rail assembly", "Drawing workspace", "Render workspace"],
    customerValue: "Real products are mostly purchased parts. Fusion brings supplier models, custom parts and drawings into one assembly, so a team designs around real off-the-shelf components."
  },

  {
    show: false,
    folder: "projects/project-2",
    title: "V8 Engine",
    tagline: "A multi-part V8 engine assembly with moving internals, drawings and animation.",
    category: "Complex assembly",
    credit: "Modeled by me following [course or YouTube channel name].",
    hero: "hero.jpg",
    heroAlt: "Rendered V8 engine assembly",
    viewer: "",
    turntable: "turntable.mp4",
    drawings: [],
    problem:  "An engine is one of the hardest things to model: dozens of parts have to fit together and move in time with each other, from the crankshaft and pistons to the heads and covers.",
    approach: "I built the engine part by part and organized it into components, then connected the moving parts with joints so the crankshaft drives the pistons. The project also has animation and drawing files for presenting and documenting the design.\n\nThe hardest part was getting the engine to move: conflicting joints locked the mechanism, and troubleshooting them one by one taught me how Fusion's joints really work together.",
    tools:    ["Components & joints", "Motion links", "Animation workspace", "Drawing workspace", "Render workspace"],
    customerValue: "Joints and motion show how parts move together on screen, so a team finds conflicts and fit problems in the software, the way I did, before paying for a prototype."
  },

  {
    show: false,
    folder: "projects/project-3",
    title: "Sunscreen Bottle, Two Ways",
    tagline: "The same consumer product modeled twice: once with solid modeling, once with surfaces.",
    category: "Surface vs. solid",
    credit: "Modeled by me following [course name].",
    hero: "hero.jpg",
    heroAlt: "Two renders of the sunscreen bottle side by side, solid version and surface version",
    viewer: "",
    turntable: "",
    drawings: [],
    problem:  "Consumer products like bottles have flowing shapes, grip features and tight curves that are hard to get right with simple extrudes. I wanted to understand when solid modeling is enough and when surfacing is the better tool.",
    approach: "I modeled the bottle first with solid modeling tools, then rebuilt it using surface modeling, and compared the two results: how much control each gave me over the shape, and how easy each was to change.\n\n[Add what you found: which method was faster, which gave the better shape.]",
    tools:    ["Solid modeling", "Surface modeling (loft, patch, trim, stitch)", "Thicken", "Render workspace"],
    customerValue: "Fusion covers both mechanical and styled consumer products, and knowing when to use solids or surfaces is how teams get to a good shape faster."
  },

  {
    show: false,
    folder: "projects/project-4",
    title: "Robotic Gripper",
    tagline: "A mechanical gripper whose linked jaws open and close together.",
    category: "Mechanism",
    credit: "Modeled by me following the Fusion 360 Mastery YouTube series.",
    hero: "hero.jpg",
    heroAlt: "Rendered robotic gripper with its jaws open",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf76397a527cda78c5?mode=embed",
    turntable: "turntable.mp4",
    drawings: [],
    problem:  "A gripper only works if its linkages move exactly as intended: both jaws have to close together and stay aligned.",
    approach: "I modeled each link and jaw as its own component, connected them with joints so one input drives the whole mechanism, and checked the motion through its full range.\n\n[Add detail: how the gripper is driven, any rendering you did.]",
    tools:    ["Components", "Revolute & slider joints", "Motion links", "Render workspace"],
    customerValue: "A team can test how a mechanism moves digitally before building it, which saves prototype cycles."
  },

  {
    show: false,
    folder: "projects/project-5",
    title: "Miter Saw Stand",
    tagline: "A folding miter saw stand with sliding extension arms, workpiece supports and stops.",
    category: "Product assembly",
    credit: "I did not design this stand. I modeled it by following a YouTube tutorial to practice assembly modeling.",
    creditUrl: "https://www.youtube.com/watch?v=OQzhOzoDCd0",
    hero: "hero.jpg",
    heroAlt: "Rendered miter saw stand with extension arms",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf5bd92f4f7e87487b?mode=embed",
    turntable: "",
    drawings: [],
    problem:  "A miter saw stand has to support long workpieces, adjust to different lengths, and fold for transport, which means many sliding and pivoting parts in one product.",
    approach: "I built the stand as a set of sub-assemblies (the main stand, the slider arm, the roller pin, the workpiece support and the work stop) and brought them together into the full product, using joints for the parts that slide and pivot.\n\nIt took me about 30 hours, and I learned a lot about joints and assemblies along the way.",
    tools:    ["Sub-assemblies", "Components & joints", "Slider joints", "Render workspace"],
    customerValue: "Breaking a product into sub-assemblies is how real teams split up work and reuse designs, and Fusion keeps those pieces linked in one place."
  },

  {
    show: false,
    folder: "projects/project-6",
    title: "Universal Joint",
    tagline: "A universal joint that transmits rotation between two shafts set at an angle.",
    category: "Mechanism",
    credit: "[My own design, or built following a course? Say which.]",
    hero: "hero.jpg",
    heroAlt: "Rendered universal joint",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cf551e0a765d564cc8?mode=embed",
    turntable: "",
    drawings: [],
    problem:  "[What were you designing, and why?]",
    approach: "[How did you build it in Fusion?]",
    tools:    ["Components", "Joints"],
    customerValue: "[One line on what this shows a customer.]"
  },

  {
    show: false,
    folder: "projects/project-7",
    title: "Three-Jaw Puller",
    tagline: "A three-jaw puller: turning the forcing screw draws the linked jaws in to pull a bearing or gear off a shaft.",
    category: "Mechanism",
    credit: "Modeled by me following a video tutorial: [tutorial name and link].",
    hero: "hero.jpg",
    heroAlt: "Rendered three-jaw puller with forcing screw and T-handle",
    viewer: "https://gmail5243234.autodesk360.com/shares/public/SH0b002QT4f665d759cfc686db83cf033755?mode=embed",
    turntable: "",
    drawings: [],
    problem:  "A puller has to grip a part from three sides at once and pull it straight off a shaft, so the jaws, links and forcing screw all have to move together.",
    approach: "I modeled the forcing screw, T-handle, center body, links and three jaws as separate components and connected them with joints, so the whole tool moves as one mechanism.\n\n[Add what was hard or what you're proud of.]",
    tools:    ["Components", "Revolute joints", "Threads", "Motion links"],
    customerValue: "A tool like this has to work the first time it's built. Simulating the motion in Fusion shows the mechanism works before any metal is cut."
  }
];

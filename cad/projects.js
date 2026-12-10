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

window.PROJECTS = [
  {
    show: false,
    folder: "projects/project-1",          // where this project's images live

    title: "Project title",                 // e.g. "Adjustable Phone Stand"
    tagline: "One sentence on what it is.", // shown under the title
    category: "Mechanical assembly",        // short tag: Part, Assembly, Surface / T-Spline, Sheet metal...

    hero: "hero.jpg",                       // REQUIRED: best render, landscape, about 1600 x 1000
    heroAlt: "Rendered view of the project",

    viewer: "",                             // OPTIONAL: Fusion public share EMBED url (see README)
    turntable: "",                          // OPTIONAL: turntable.gif or turntable.mp4 in the folder
    drawings: [],                           // OPTIONAL: e.g. ["drawing-1.png", "drawing-2.png"]

    problem:  "What were you designing, and why? What constraints did it have?",
    approach: "How did you build it in Fusion? Sketch strategy, parameters, how you set up components and joints.",
    tools:    ["Parametric sketching", "Extrude", "Fillet", "Joints"],
    customerValue: "One line on what this shows a customer, e.g. how parametric design cuts the cost of design changes."
  },

  {
    show: false,
    folder: "projects/project-2",
    title: "Project title",
    tagline: "One sentence on what it is.",
    category: "Surface / T-Spline",
    hero: "hero.jpg",
    heroAlt: "Rendered view of the project",
    viewer: "",
    turntable: "",
    drawings: [],
    problem:  "What were you designing, and why?",
    approach: "How did you build it in Fusion?",
    tools:    ["Form (T-Spline) workspace", "Loft", "Sweep"],
    customerValue: "One line on what this shows a customer."
  },

  {
    show: false,
    folder: "projects/project-3",
    title: "Project title",
    tagline: "One sentence on what it is.",
    category: "Assembly",
    hero: "hero.jpg",
    heroAlt: "Rendered view of the project",
    viewer: "",
    turntable: "",
    drawings: [],
    problem:  "What were you designing, and why?",
    approach: "How did you build it in Fusion?",
    tools:    ["Components", "As-built joints", "Motion study"],
    customerValue: "One line on what this shows a customer."
  },

  {
    show: false,
    folder: "projects/project-4",
    title: "Project title",
    tagline: "One sentence on what it is.",
    category: "Part design",
    hero: "hero.jpg",
    heroAlt: "Rendered view of the project",
    viewer: "",
    turntable: "",
    drawings: [],
    problem:  "What were you designing, and why?",
    approach: "How did you build it in Fusion?",
    tools:    ["User parameters", "Revolve", "Pattern"],
    customerValue: "One line on what this shows a customer."
  },

  {
    show: false,
    folder: "projects/project-5",
    title: "Project title",
    tagline: "One sentence on what it is.",
    category: "Drawing / Documentation",
    hero: "hero.jpg",
    heroAlt: "Rendered view of the project",
    viewer: "",
    turntable: "",
    drawings: [],
    problem:  "What were you designing, and why?",
    approach: "How did you build it in Fusion?",
    tools:    ["Drawing workspace", "Render workspace"],
    customerValue: "One line on what this shows a customer."
  }
];

# markmatejcek.github.io

- **Resume:** https://markmatejcek.github.io/ (`index.html`)
- **CAD portfolio:** https://markmatejcek.github.io/cad/ (everything in the `cad/` folder)

No build step. GitHub Pages serves the files as they are, and changes go live a minute or two after they land on `main`.

---

## Adding a CAD project (about 15 minutes each)

There are 5 project slots. Each one has a folder for its images and a block of text in **`cad/projects.js`**. That is the only file you edit.

### 1. Export your media from Fusion

| What | Required? | How in Fusion | Save as |
|---|---|---|---|
| **Hero render** | Yes | Render workspace > In-canvas render or Cloud render. Landscape, about 1600 x 1000, clean background. A render looks far better than a viewport screenshot. | `hero.jpg` |
| **Live 3D model** | Recommended | Share > Public link > turn on > copy the **Embed** code (see step 3). | a link, not a file |
| **Turntable** | Optional | Render workspace > Turntable, or Animation workspace > Publish video. Keep it under about 8 MB. | `turntable.mp4` or `turntable.gif` |
| **Drawings** | Optional | Drawing workspace > export PDF, then save the sheet as PNG (or screenshot it at full size). | `drawing-1.png`, `drawing-2.png` |

### 2. Put the files in the project's folder

Project 1 goes in `cad/projects/project-1/`, project 2 in `cad/projects/project-2/`, and so on.

On GitHub.com: open the folder, click **Add file > Upload files**, drag the files in, and commit.

### 3. Get the live 3D viewer link (optional but worth it)

1. In Fusion (desktop or the web client at your Autodesk Hub), open the design and choose **Share > Public link**.
2. Turn the link on. Untick "Allow download" unless you want people to download the file.
3. Click **Embed** and copy the code. It looks like `<iframe src="https://....autodesk360.com/shares/public/SH...?mode=embed" ...>`.
4. Copy **only the URL inside `src="..."`** and paste it into the `viewer:` line.

Visitors see a button, "Open interactive 3D model", and can then spin, zoom and explode the model in their browser. It only loads when clicked, so the page stays fast.

### 4. Fill in the text in `cad/projects.js`

Open `cad/projects.js` on GitHub, click the pencil icon, and edit the block for that project:

```js
{
  show: true,                               // true = live on the site
  folder: "projects/project-1",
  title: "Adjustable Phone Stand",
  tagline: "A print-ready stand with a hinged, angle-locking arm.",
  category: "Assembly",
  credit: "Modeled by me following the XYZ course.",   // be upfront about tutorials
  creditUrl: "https://www.youtube.com/watch?v=...",     // optional: adds a "Watch the tutorial" link
  hero: "hero.jpg",
  heroAlt: "Rendered phone stand on a desk",
  viewer: "https://myhub.autodesk360.com/shares/public/SH...?mode=embed",
  turntable: "turntable.mp4",
  drawings: ["drawing-1.png"],
  problem:  "What were you designing, and why? What constraints?",
  approach: "How you modeled it: sketches, parameters, components, joints.",
  tools:    ["User parameters", "Revolute joint", "Render workspace"],
  customerValue: "Shows how joints let a team check motion and fit before paying for a prototype."
},
```

Rules that keep it working:
- Keep the quotes `"..."` and the comma at the end of each line.
- `screenshots`: optional list of full-window Fusion screenshots (e.g. `["fusion-1.jpg"]`), shown large under "Inside Fusion".
- For anything you don't have, leave `""` (or `[]` for `drawings`) and that part is skipped.
- `credit` shows under the title in italics; add `creditUrl` to link the tutorial. Use it to say whether you designed the project or built it from a course or instructions.
- To start a new paragraph in `problem` or `approach`, put `\n\n` in the text.

### 5. Preview, then publish

- While `show: false`, the project is hidden. To see every slot, visit **https://markmatejcek.github.io/cad/?preview**.
- When it looks right, change it to `show: true` and commit. That's it.

### Writing tips for a sales audience

- **Problem:** one or two sentences a buyer would recognize ("a bracket that had to fit three motor sizes").
- **Approach:** name the Fusion features you used and why. This is where you show product fluency.
- **What it shows a customer:** tie it to a business outcome: fewer design changes, faster iterations, catching interference before manufacturing, sharing designs with non-CAD stakeholders.

### Want more than 5 projects?

Copy one whole `{ ... },` block in `projects.js`, paste it below the others, and point `folder` to a new folder such as `projects/project-6`.

---

## Other things you might edit

- **About, Certifications, Contact text:** `cad/index.html`. Search for the heading and edit the text below it.
- **Credential links:** each certification links to `udemy.com/certificate/<credential ID>/`. Click each one once to confirm it opens.
- **Colors and fonts:** `cad/style.css` (the variables at the top match the resume page).

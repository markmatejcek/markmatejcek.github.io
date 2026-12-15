// Renders the projects listed in projects.js. You should not need to edit this file.
(function () {
  var list = document.getElementById("project-list");
  var preview = /[?&]preview\b/.test(location.search);
  var projects = (window.PROJECTS || []).filter(function (p) { return p.show || preview; });

  if (preview) document.getElementById("preview-banner").hidden = false;

  if (!projects.length) {
    list.appendChild(el("p", { className: "empty" }, "New Fusion projects are on the way. Check back soon."));
    return;
  }

  projects.forEach(function (p) { list.appendChild(card(p)); });

  function card(p) {
    var folder = (p.folder || "").replace(/\/$/, "") + "/";
    var src = function (file) { return /^https?:\/\//.test(file) ? file : folder + file; };

    var art = el("article", { className: "project" });

    var hero = el("img", {
      className: "heroimg",
      src: p.hero ? src(p.hero) : "images/placeholder.svg",
      alt: p.heroAlt || p.title || "Project render",
      loading: "lazy"
    });
    // No render yet: show the first Fusion screenshot as the main image instead
    // (and drop the duplicate "Inside Fusion" block), else the placeholder.
    var firstShot = (p.screenshots || [])[0];
    hero.onerror = function () {
      if (firstShot && hero.getAttribute("data-fallback") !== "shot") {
        hero.setAttribute("data-fallback", "shot");
        hero.classList.add("is-shot");
        hero.alt = (p.title || "") + " open in Autodesk Fusion";
        hero.src = src(firstShot);
        var dup = art.querySelector(".shot");
        if (dup) dup.remove();
      } else {
        hero.onerror = null;
        hero.classList.remove("is-shot");
        hero.src = "images/placeholder.svg";
      }
    };
    art.appendChild(hero);

    var body = el("div", { className: "body" });
    if (p.category) body.appendChild(el("span", { className: "cat" }, p.category));
    body.appendChild(el("h3", {}, p.title || "Untitled project"));
    if (p.tagline) body.appendChild(el("p", { className: "tagline" }, p.tagline));
    if (p.credit) {
      var cr = el("p", { className: "credit" }, p.credit);
      if (p.creditUrl && /^https:\/\//.test(p.creditUrl)) {
        cr.appendChild(document.createTextNode(" "));
        cr.appendChild(el("a", { href: p.creditUrl, target: "_blank", rel: "noopener" }, p.creditLinkText || "Watch the tutorial"));
      }
      body.appendChild(cr);
    }

    if (p.customerValue) {
      var v = el("div", { className: "value" });
      v.appendChild(el("b", {}, "What this shows a customer"));
      v.appendChild(document.createTextNode(p.customerValue));
      body.appendChild(v);
    }

    var g = el("div", { className: "grid2" });
    g.appendChild(block("The problem", p.problem));
    g.appendChild(block("My approach", p.approach));
    body.appendChild(g);

    if (p.tools && p.tools.length) {
      body.appendChild(el("h4", { style: "margin-top:12px" }, "Fusion tools used"));
      var ul = el("ul", { className: "chips" });
      p.tools.forEach(function (t) { ul.appendChild(el("li", {}, t)); });
      body.appendChild(ul);
    }

    // Live 3D viewer: loads only when clicked, so the page stays fast.
    if (p.viewer && /^https:\/\//.test(p.viewer)) {
      var m = el("div", { className: "media" });
      m.appendChild(el("h4", {}, "Live 3D model"));
      var box = el("div", { className: "viewer-box" });
      var btn = el("button", { className: "btn primary", type: "button" }, "Open interactive 3D model");
      btn.onclick = function () {
        box.innerHTML = "";
        box.appendChild(el("iframe", {
          src: p.viewer,
          title: (p.title || "Project") + " 3D model",
          allowFullscreen: true,
          allow: "fullscreen"
        }));
      };
      box.appendChild(btn);
      m.appendChild(box);
      body.appendChild(m);
    }

    // Screenshots of the design open in Fusion (browser tree and timeline)
    (p.screenshots || []).forEach(function (f, i) {
      var url = src(f);
      var sm = el("div", { className: "media shot" });
      sm.appendChild(el("h4", {}, i ? "Inside Fusion (" + (i + 1) + ")" : "Inside Fusion"));
      var sa = el("a", { href: url, target: "_blank", rel: "noopener", title: "Open full size" });
      var simg = el("img", { src: url, alt: (p.title || "") + " open in Autodesk Fusion, showing the browser tree and design timeline", loading: "lazy" });
      simg.onerror = function () { sm.remove(); };
      sa.appendChild(simg);
      sm.appendChild(sa);
      sm.appendChild(el("p", { className: "shot-note" }, "The component tree on the left and the timeline along the bottom show how the model was built. Click to open full size."));
      body.appendChild(sm);
    });

    // Turntable and drawings
    var extras = [];
    if (p.turntable) extras.push({ file: p.turntable, label: "Turntable" });
    (p.drawings || []).forEach(function (d, i) { extras.push({ file: d, label: "Drawing " + (i + 1) }); });
    if (extras.length) {
      var m2 = el("div", { className: "media" });
      m2.appendChild(el("h4", {}, "Turntable & drawings"));
      var gal = el("div", { className: "gallery" });
      extras.forEach(function (x) {
        var url = src(x.file);
        var a = el("a", { href: url, target: "_blank", rel: "noopener", title: x.label });
        var media = /\.(mp4|webm)$/i.test(x.file)
          ? el("video", { src: url, autoplay: true, muted: true, loop: true, playsInline: true })
          : el("img", { src: url, alt: (p.title || "") + " " + x.label, loading: "lazy" });
        // Hide a file that hasn't been uploaded yet, and the heading if nothing is left
        media.onerror = function () { a.remove(); if (!gal.children.length) m2.remove(); };
        a.appendChild(media);
        gal.appendChild(a);
      });
      m2.appendChild(gal);
      body.appendChild(m2);
    }

    art.appendChild(body);
    return art;
  }

  function block(label, text) {
    var d = el("div");
    d.appendChild(el("h4", {}, label));
    if (text) String(text).split(/\n\s*\n/).forEach(function (para) { d.appendChild(el("p", {}, para)); });
    return d;
  }

  function el(tag, props, text) {
    var n = document.createElement(tag);
    for (var k in props || {}) {
      if (k === "style") n.setAttribute("style", props[k]);
      else n[k] = props[k];
    }
    if (text != null) n.textContent = text;
    return n;
  }
})();

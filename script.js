// Builds the cards from data.js. You do not need to edit this file.
function el(parent, tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  parent.appendChild(e);
  return e;
}

// Opens the website if there is a link, otherwise shows the picture full size
function openItem(item) {
  if (item.link) {
    window.open(item.link, "_blank", "noopener");
  } else {
    document.getElementById("viewerImg").src = item.image;
    document.getElementById("viewerImg").alt = item.title;
    document.getElementById("viewer").showModal();
  }
}

// Project card: logo, name, tools, Visit button, description, screenshot
function showProjects(items) {
  items.forEach(function (item) {
    const card = el(document.getElementById("projectList"), "article", "card");
    const head = el(card, "div", "head");
    el(head, "span", "logo", item.logo);
    const name = el(head, "div", "name");
    el(name, "h3", "", item.title);
    el(name, "p", "stack", item.stack);
    el(head, "button", "visit", "Visit ↗").onclick = function () { openItem(item); };
    el(card, "p", "", item.did);
    const thumb = el(card, "button", "thumb");
    const img = el(thumb, "img");
    img.src = item.image;
    img.alt = item.title;
    thumb.onclick = function () { openItem(item); };
  });
}

function show(boxId, items) {
  items.forEach(function (item) {
    const card = el(document.getElementById(boxId), "article", "card");
    if (item.image) {
      const thumb = el(card, "button", "thumb");
      const img = el(thumb, "img");
      img.src = item.image;
      img.alt = item.title;
      thumb.onclick = function () { openItem(item); };
    }
    if (item.tag) el(card, "p", "num", item.tag);
    el(card, "h3", "", item.title);
    el(card, "p", "", item.did || item.detail);
    if (item.result) {
      const r = el(card, "p", "res");
      el(r, "b", "", "Result");
      r.appendChild(document.createTextNode(item.result));
    }
    if (item.image) {
      const label = item.link ? (boxId === "projectList" ? "See full website →" : "View certificate →") : "See preview →";
      el(card, "button", "view", label).onclick = function () { openItem(item); };
    }
  });
}

showProjects(projects);
show("expList", experience);
show("certList", certifications);
show("awardList", achievements);

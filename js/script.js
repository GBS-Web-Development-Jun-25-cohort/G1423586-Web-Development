"use strict";

const attractionWebsites = {
  "Evangelical Church": "https://primariabistrita.ro/toate-anunturile/din-6-mai-2025-intra-in-vigoare-taxa-de-vizitarea-a-turnului-bisericii-evanghelice/",
  "Sugălete Arcades": "https://primariabistrita.ro/municipiul-bistrita/bistrita-turistica/",
  "Coopers’ Tower": "https://primariabistrita.ro/wp-content/uploads/2025/12/turnul-dogarilor.pdf",
  "Silversmith’s House": "https://cmbn.ro/casa-argintarului/",
  "Bistrița-Năsăud County Museum": "https://cmbn.ro/muzeul-bistrita/",
  "Culture Palace": "https://www.palatulculturiibistrita.ro/",
  "Colibița Lake": "https://primariabistritabirgaului.ro/ro/turism"
};

const places = [
  {
    id: "church",
    name: "Evangelical Church",
    category: "Landmark",
    area: "Piața Centrală, Bistrița",
    featured: true,
    description: "The church and its clock tower are the focal point of Bistrița’s central square.",
    tip: "Start in the square for a view of the tower and façade. Check local visitor information before planning to enter.",
    alt: "Clock tower and white façade of Bistrița’s Evangelical Church",
    photo: ["2/2e", "Biserica Evanghelică din Bistrița.jpg", "Cătălin Vârgă", "3.0/ro"]
  },
  {
    id: "arcades",
    name: "Sugălete Arcades",
    category: "Landmark",
    area: "Piața Centrală, Bistrița",
    description: "A row of historic houses with an arched walkway along the central square.",
    tip: "Visit the arcades and Evangelical Church on the same walk. From the square, look for the repeating arches below the houses.",
    alt: "Historic Sugălete buildings lining Bistrița’s central square",
    photo: ["1/1d", "RO Bistrita Ansamblul urban „Șirul Sugălete” (1).jpg", "Țetcu Mircea Rareș", "4.0"]
  },
  {
    id: "tower",
    name: "Coopers’ Tower",
    category: "Landmark",
    area: "Strada Dogarilor, Bistrița",
    description: "Known locally as Turnul Dogarilor, this tower survives from the city’s medieval defences.",
    tip: "Look for the tower and the adjoining remains of the old fortifications. It makes a short outdoor stop on a walk from the central square.",
    alt: "The historic stone Coopers’ Tower in Bistrița",
    photo: ["1/16", "Cetatea Bistritei - Turnul Dogarilor by bmanolea.jpg", "bmanolea", "2.0"]
  },
  {
    id: "silversmith",
    name: "Silversmith’s House",
    category: "Museum",
    area: "Strada Dornei, Bistrița",
    featured: true,
    description: "Casa Argintarului is a Renaissance house near the central square and part of the county museum complex.",
    tip: "Pause to look at the stonework around the windows. Consult the museum’s visitor information before planning an indoor visit.",
    alt: "Street-facing exterior of the Silversmith’s House",
    photo: ["e/e7", "RO BN Bistrita str Dornei 5.jpg", "Țetcu Mircea Rareș", "4.0"]
  },
  {
    id: "museum",
    name: "Bistrița-Năsăud County Museum",
    category: "Museum",
    area: "Strada General Grigore Bălan, Bistrița",
    description: "The county museum occupies a former military building and is a starting point for learning about the region.",
    tip: "Choose an exhibition before you go and check opening arrangements with the museum.",
    alt: "Exterior of the former barracks housing Bistrița’s county museum",
    photo: ["4/4b", "RO BN Muzeul Judetean Bistrita-Nasaud (3).jpg", "Țetcu Mircea Rareș", "4.0"]
  },
  {
    id: "palace",
    name: "Culture Palace",
    category: "Culture",
    area: "Strada Albert Berger, Bistrița",
    description: "Palatul Culturii was built for the city’s craftspeople’s association and now serves as a cultural venue.",
    tip: "Include the building on a city walk. If you want to attend a performance, check the venue’s programme first.",
    alt: "Bistrița’s Culture Palace seen above the surrounding rooftops",
    photo: ["d/d0", "Palatul Culturii Bistriţa.jpg", "Dan Retegan", "3.0/ro"]
  },
  {
    id: "lake",
    name: "Colibița Lake",
    category: "Day trip",
    area: "Bistrița Bârgăului, Bistrița-Năsăud County",
    featured: true,
    description: "A mountain reservoir beyond the city, with wooded slopes around the water.",
    tip: "Allow a separate outing for the lake. Before leaving, check the weather and identify where visitors can access the shore.",
    keywords: "nature mountains reservoir photography dam",
    alt: "Sunlight reflecting on Colibița Lake below wooded hills",
    photo: ["0/09", "Lake Colibita - overlooking the dam.jpg", "Danretegan", null]
  }
];
const $ = (selector) => document.querySelector(selector);
const storageKey = "discover-bistrita-saved-v1";
const knownIds = new Set(places.map(({ id }) => id));
const list = $("[data-list]");
const listType = list?.dataset.list;
const search = $("#search");
const category = $("#category");
const status = make("p", "sr-only");

status.setAttribute("role", "status");
document.body.append(status);

let saved = readSaved();

function make(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.textContent = text;
  return node;
}

function readSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return new Set(Array.isArray(ids) ? ids.filter((id) => knownIds.has(id)) : []);
  } catch {
    return new Set();
  }
}

function countText() {
  return `${saved.size} saved ${saved.size === 1 ? "place" : "places"}`;
}

function updateCount() {
  document.querySelectorAll("[data-count]").forEach((node) => {
    node.textContent = `(${saved.size})`;
  });
  if ($("#saved-total")) $("#saved-total").textContent = `${countText()}.`;
  if ($("#empty")) $("#empty").hidden = saved.size > 0;
}

function fileName(place) {
  return encodeURIComponent(place.photo[1].replace(/ /g, "_"));
}

function loadPhoto(img, place, onMissing) {
  const [folder] = place.photo;
  const remote = `https://upload.wikimedia.org/wikipedia/commons/${folder}/${fileName(place)}`;

  function tryRemote() {
    img.addEventListener("error", onMissing, { once: true });
    img.src = remote;
  }

  img.addEventListener("error", tryRemote, { once: true });
  img.src = `../media/images/${place.id}.jpg`;
}

function labelSaveButton(button, place) {
  const label = saved.has(place.id) ? "Remove from favourites" : "Add to favourites";
  button.textContent = label;
  button.setAttribute("aria-label", `${label}: ${place.name}`);
}

function changeSaved(place, button, card) {
  const removing = saved.has(place.id);
  if (removing) saved.delete(place.id);
  else saved.add(place.id);

  let warning = "";
  try {
    localStorage.setItem(storageKey, JSON.stringify([...saved]));
  } catch {
    warning = " Browser storage is unavailable; this change may not carry across pages.";
  }

  if (listType === "saved" && removing) {
    const neighbour = card.nextElementSibling ?? card.previousElementSibling;
    const nextControl = neighbour?.querySelector("[data-save]") ?? $("#browse");
    nextControl?.focus();
    card.remove();
  } else {
    labelSaveButton(button, place);
  }

  updateCount();
  status.className = warning ? "wrap feedback" : "sr-only";
  const action = removing ? "removed from" : "added to";
  status.textContent = `${place.name} ${action} favourites. ${countText()}.${warning}`;
}

function createCard(place) {
  const card = make("article", "card");
  const title = make(listType === "featured" ? "h3" : "h2", "", place.name);
  title.id = `title-${place.id}`;
  card.setAttribute("aria-labelledby", title.id);

  const media = make("div", "card-media");
  const image = make("img");
  image.alt = place.alt;
  image.dataset.place = place.id;
  image.loading = "lazy";
  image.decoding = "async";
  media.append(image);
  loadPhoto(image, place, () => {
    media.replaceChildren(make("span", "", "Photo unavailable"));
  });

  const body = make("div", "card-body");
  const actions = make("div", "actions");
  const details = make("div", "details");
  details.id = `details-${place.id}`;
  details.hidden = true;
  details.append(make("p", "", place.tip));

  const detailsButton = make("button", "secondary");
  detailsButton.type = "button";
  detailsButton.setAttribute("aria-controls", details.id);

  function labelDetailsButton() {
    const label = details.hidden ? "View details" : "Hide details";
    detailsButton.textContent = label;
    detailsButton.setAttribute("aria-expanded", String(!details.hidden));
    detailsButton.setAttribute("aria-label", `${label}: ${place.name}`);
  }

  labelDetailsButton();
  detailsButton.addEventListener("click", () => {
    details.hidden = !details.hidden;
    labelDetailsButton();
  });

  const saveButton = make("button");
  saveButton.type = "button";
  saveButton.dataset.save = place.id;
  labelSaveButton(saveButton, place);
  saveButton.addEventListener("click", () => changeSaved(place, saveButton, card));

  actions.append(detailsButton, saveButton);
 
const mapLink = document.createElement("a");
const mapQuery = encodeURIComponent(`${place.name}, ${place.area}, Romania`);
mapLink.href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
mapLink.textContent = "View on Google Maps";
mapLink.className = "button secondary";
actions.append(mapLink);

  body.append(
    make("p", "tag", place.category),
    title,
    make("p", "muted", place.area),
    make("p", "", place.description),
    actions,
    details
  );
  const websiteUrl = attractionWebsites[place.name];

if (websiteUrl) {
  const photoLink = document.createElement("a");
  photoLink.href = websiteUrl;
  photoLink.target = "_blank";
  photoLink.rel = "noopener noreferrer";
  photoLink.setAttribute("aria-label", `Learn about ${place.name} (opens in a new tab)`);

  photoLink.append(media);
  card.append(photoLink, body);
} else {
  card.append(media, body);
}
const foodStopsByAttraction = {
  "Evangelical Church": ["Restaurant Central Bistrița"],
  "Sugălete Arcades": ["Restaurant Central Bistrița"],
  "Coopers’ Tower": ["Taverna Dogarilor"],
  "Silversmith’s House": ["Restaurant Central Bistrița"],
  "Bistrița-Năsăud County Museum": ["Grand Hotel Coroana Restaurant"],
  "Culture Palace": ["Crama Veche"],
  "Colibița Lake": ["Roser House Restaurant", "Vatra Colibița"]
};

const foodStops = foodStopsByAttraction[place.name.replace(/'/g, "’")];

if (foodStops) {
  const isLake = place.name === "Colibița Lake";
  const foodBox = document.createElement("div");
  foodBox.className = "food-stops details";

  const heading = document.createElement("h3");
  heading.textContent = isLake ? "Where to eat by the lake" : "Where to eat nearby";

  const list = document.createElement("ul");

  for (const restaurant of foodStops) {
    const item = document.createElement("li");
    const link = document.createElement("a");
    const location = isLake ? "Colibița" : "Bistrița";
    const foodQuery = encodeURIComponent(`${restaurant}, ${location}, Romania`);

    link.href = `https://www.google.com/maps/search/?api=1&query=${foodQuery}`;
    link.textContent = restaurant;
    item.append(link);
    list.append(item);
  }

  foodBox.append(heading, list);
  body.insertBefore(foodBox, actions);
}

  return card;
}

function render(items) {
  list.replaceChildren(...items.map(createCard));
}

// Compare without accents so typing "Colibita" finds "Colibița".
function normalize(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}

function filterPlaces() {
  const terms = normalize(search.value).split(/\s+/).filter(Boolean);
  const matches = places.filter((place) => {
    const text = normalize([
      place.name, place.area, place.category, place.description, place.keywords
    ].join(" "));
    return (!category.value || category.value === place.category) &&
      terms.every((term) => text.includes(term));
  });

  render(matches);
  $("#results").textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? "attraction" : "attractions"} found.`
    : "No attractions found. Try another keyword or category.";
}

function initListing() {
  const categories = [...new Set(places.map((place) => place.category))].sort();
  for (const name of categories) {
    category.add(new Option(name, name));
  }

  const requested = new URLSearchParams(location.search).get("category");
  if (categories.includes(requested)) category.value = requested;

  $("#filters").hidden = false;
  search.addEventListener("input", filterPlaces);
  category.addEventListener("change", filterPlaces);
  $("#clear").addEventListener("click", () => {
    search.value = "";
    category.value = "";
    filterPlaces();
    search.focus();
  });
  filterPlaces();
}

function syncSavedControls() {
  updateCount();
  if (listType === "saved") {
    render(places.filter((place) => saved.has(place.id)));
  } else {
    document.querySelectorAll("[data-save]").forEach((button) => {
      const place = places.find(({ id }) => id === button.dataset.save);
      if (place) labelSaveButton(button, place);
    });
  }
}

function initForm() {
  const form = $("#enquiry");
  if (!form) return;

  const name = $("#visitor-name");
  const email = $("#visitor-email");
  const message = $("#visitor-message");
  const feedback = $("#form-status");
  const fields = [
    {
      input: name, error: $("#name-error"),
      check: () => name.value.trim() ? "" : "Enter your name."
    },
    {
      input: email, error: $("#email-error"),
      check: () => !email.value.trim()
        ? "Enter your email address."
        : email.validity.typeMismatch
          ? "Enter an email address like name@example.com."
          : ""
    },
    {
      input: message, error: $("#message-error"),
      check: () => message.value.trim().length >= 10
        ? "" : "Enter at least 10 characters for your enquiry."
    }
  ];

  function validate(field) {
    const error = field.check();
    field.error.textContent = error;
    if (error) field.input.setAttribute("aria-invalid", "true");
    else field.input.removeAttribute("aria-invalid");
    return !error;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = fields.filter((field) => !validate(field));
    if (invalid.length) {
      feedback.textContent = `Please correct ${invalid.length} ${invalid.length === 1 ? "field" : "fields"}.`;
      invalid[0].input.focus();
      return;
    }
    feedback.textContent = "Your entries passed validation. No message was sent.";
  });

  for (const field of fields) {
    if (!field.input) continue;

    field.input.addEventListener("input", () => {
      feedback.textContent = "";
      if (field.input.hasAttribute("aria-invalid")) validate(field);
    });
  }

  form.noValidate = true;
  form.hidden = false;
}

function initCredits() {
  const credits = $("#photo-credits");
  if (!credits) return;

  for (const place of places) {
    const [, title, author, licence] = place.photo;
    const item = make("li");
    const source = make("a", "", title);
    source.href = `https://commons.wikimedia.org/wiki/File:${fileName(place)}`;
    item.append(source, ` — ${author}; `);
    if (licence) {
      const label = licence === "3.0/ro" ? "CC BY-SA 3.0 Romania" : `CC BY-SA ${licence}`;
      const link = make("a", "", label);
      link.href = `https://creativecommons.org/licenses/by-sa/${licence}/`;
      item.append(link);
    } else {
      item.append("public domain");
    }
    item.append(`. Local file: ${place.id}.jpg.`);
    credits.append(item);
  }
}

const hero = $(".hero");
if (hero) {
  const image = make("img", "hero-photo");
  image.alt = "";
  hero.prepend(image);
  loadPhoto(image, places.find(({ id }) => id === "lake"), () => image.remove());
}

if (listType === "featured") render(places.filter((place) => place.featured));
if (listType === "all") initListing();
syncSavedControls();
initForm();
initCredits();

// Keep badges and saved controls in sync if a page is restored by Back.
window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    const restored = readSaved();
    const changed = restored.size !== saved.size || [...restored].some((id) => !saved.has(id));
    if (changed) {
      saved = restored;
      syncSavedControls();
    }
  }
});

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const enquiry = document.querySelector("#enquiry");
    const status = document.querySelector("#form-status");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const enquiryError = document.querySelector("#enquiry-error");

    nameError.textContent = "";
    emailError.textContent = "";
    enquiryError.textContent = "";
    status.textContent = "";

    let isValid = true;

    if (name.value.trim().length < 2) {
      nameError.textContent = "Please enter your name.";
      isValid = false;
    }

    if (!email.validity.valid || email.value.trim() === "") {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (enquiry.value.trim().length < 10) {
      enquiryError.textContent = "Please enter at least 10 characters.";
      isValid = false;
    }

    if (!isValid) {
      status.textContent = "Please check the fields above.";
      return;
    }

    status.textContent = "Thanks for your enquiry!";
    contactForm.reset();
  });
}

const categories = {
  planas: {
    title: "Sandalias planas",
    models: [
      {
        name: "Tiras Rojas",
        description: "Sandalia abierta roja y blanca",
        photo: "photo-1584521517269-0aba29c53945",
        alt: "Sandalias abiertas rojas y blancas",
      },
      {
        name: "Negra Esencial",
        description: "Sandalias negras de tiras",
        photo: "photo-1566499003412-4736d6099504",
        alt: "Sandalias negras para mujer",
      },
      {
        name: "Floral de Verano",
        description: "Sandalia plana con estampado floral",
        photo: "photo-1619510331283-a46c425e48bb",
        alt: "Sandalias planas florales blancas y marrones",
      },
      {
        name: "Cuero Marrón",
        description: "Sandalia abierta de cuero",
        photo: "photo-1613912804931-c3512f360cd3",
        alt: "Sandalias abiertas de cuero marrón",
      },
      {
        name: "Marrón Clásica",
        description: "Tiras de cuero en tono marrón",
        photo: "photo-1613662632164-7f2b081a5b46",
        alt: "Sandalias de cuero marrón sobre fondo blanco",
      },
      {
        name: "Tiras Negras y Canela",
        description: "Sandalias cómodas de tiras",
        photo: "photo-1512664401326-cd1a54ccd52d",
        alt: "Mujeres con sandalias de tiras negras y marrones",
      },
    ],
  },
  "tacon-bajo": {
    title: "Sandalias de tacón bajo",
    models: [
      {
        name: "Verde Oliva",
        description: "Sandalia verde de tacón",
        photo: "photo-1734834845352-47f87834d026",
        alt: "Sandalia verde de tacón para mujer",
      },
      {
        name: "Negra Ante",
        description: "Tacón bajo ancho en ante",
        photo: "photo-1789110519446-77822570546e",
        alt: "Sandalias negras de ante con tacón ancho",
      },
      {
        name: "Negra y Rosa",
        description: "Sandalia peep toe de dos tonos",
        photo: "photo-1585488434451-7ee645d0574b",
        alt: "Sandalias peep toe negras y rosas",
      },
      {
        name: "Marrón Suave",
        description: "Sandalia marrón de tacón cómodo",
        photo: "photo-1572344857518-c8f0d3d5906a",
        alt: "Sandalias de tacón marrones",
      },
      {
        name: "Rosa y Blanco",
        description: "Sandalia peep toe en tonos claros",
        photo: "photo-1630407332126-70ebb700976b",
        alt: "Sandalias peep toe rosas y blancas",
      },
      {
        name: "Blanca Peep Toe",
        description: "Sandalia blanca de punta abierta",
        photo: "photo-1614634717465-eb3d6bc8d930",
        alt: "Sandalias blancas peep toe para mujer",
      },
    ],
  },
  "tacon-alto": {
    title: "Sandalias de tacón alto",
    models: [
      {
        name: "Plateada de Fiesta",
        description: "Tiras plateadas y tacón alto",
        photo: "photo-1789110519500-00ec76088f81",
        alt: "Sandalias plateadas de tacón alto con tiras",
      },
      {
        name: "Negra Charol",
        description: "Charol negro con tira al tobillo",
        photo: "photo-1789110519471-74ac17dd1cf6",
        alt: "Sandalias negras de charol con tiras al tobillo",
      },
      {
        name: "Negra de Tiras",
        description: "Sandalia negra de tacón alto",
        photo: "photo-1789110519274-5613cdc02fb2",
        alt: "Sandalia negra de charol con tacón alto y tiras finas",
      },
      {
        name: "Blanca Elegante",
        description: "Sandalia blanca peep toe",
        photo: "photo-1614634717465-eb3d6bc8d930",
        alt: "Sandalias blancas de tacón peep toe",
      },
      {
        name: "Plateada Cruzada",
        description: "Sandalia de tiras finas plateadas",
        photo: "photo-1789110519282-744f4955e1ba",
        alt: "Sandalia plateada de tacón alto con tiras finas",
      },
      {
        name: "Cuero para la Noche",
        description: "Sandalias marrones de tacón",
        photo: "photo-1553545985-1e0d8781d5db",
        alt: "Mujer con sandalias de tacón de cuero marrón",
      },
    ],
  },
};

const list = document.querySelector("#model-list");
const categoryTitle = document.querySelector("#category-title");
const tabs = document.querySelectorAll(".category-tab");
const photoViewer = document.querySelector("#photo-viewer");
const viewerImage = photoViewer?.querySelector(".photo-viewer-image");
const viewerTitle = photoViewer?.querySelector("#viewer-title");
const viewerCaption = photoViewer?.querySelector(".photo-viewer-caption");
const viewerClose = photoViewer?.querySelector(".photo-viewer-close");

if (
  !(list instanceof HTMLElement) ||
  !(categoryTitle instanceof HTMLElement) ||
  !(photoViewer instanceof HTMLDialogElement) ||
  !(viewerImage instanceof HTMLImageElement) ||
  !(viewerTitle instanceof HTMLElement) ||
  !(viewerCaption instanceof HTMLElement) ||
  !(viewerClose instanceof HTMLButtonElement)
) {
  throw new Error("No se encontraron los elementos necesarios del catálogo.");
}

function openPhotoViewer(model) {
  viewerImage.src = `https://images.unsplash.com/${model.photo}?auto=format&fit=max&w=1600&q=90`;
  viewerImage.alt = model.alt;
  viewerTitle.textContent = model.name;
  viewerCaption.textContent = model.description;
  photoViewer.showModal();
}

viewerClose.addEventListener("click", () => photoViewer.close());
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && photoViewer.open) {
    event.preventDefault();
    photoViewer.close();
  }
});
photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) photoViewer.close();
});

function renderCategory(categoryKey) {
  const category = categories[categoryKey];
  if (!category) throw new Error(`Sección de catálogo desconocida: ${categoryKey}`);

  categoryTitle.textContent = category.title;
  list.replaceChildren();

  for (const [index, model] of category.models.entries()) {
    const card = document.createElement("article");
    card.className = "model-card";

    const imageWrap = document.createElement("div");
    imageWrap.className = "model-image-wrap";

    const imageButton = document.createElement("button");
    imageButton.className = "model-image-button";
    imageButton.type = "button";
    imageButton.setAttribute("aria-label", `Ampliar foto: ${model.name}`);
    imageButton.addEventListener("click", () => openPhotoViewer(model));

    const image = document.createElement("img");
    image.className = "model-image";
    image.src = `https://images.unsplash.com/${model.photo}?auto=format&fit=crop&w=700&q=85`;
    image.alt = model.alt;
    image.loading = "lazy";
    image.addEventListener("error", () => {
      const unavailable = document.createElement("span");
      unavailable.className = "image-unavailable";
      unavailable.textContent = "Foto no disponible";
      imageButton.replaceChildren(unavailable);
      imageButton.disabled = true;
    }, { once: true });

    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = model.name;
    const description = document.createElement("p");
    description.textContent = model.description;
    const number = document.createElement("span");
    number.className = "model-number";
    number.textContent = `Modelo ${String(index + 1).padStart(2, "0")}`;

    details.append(title, description, number);
    imageButton.append(image);
    imageWrap.append(imageButton);
    card.append(imageWrap, details);
    list.append(card);
  }
}

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    const categoryKey = tab.dataset.category;
    if (!categoryKey) throw new Error("La sección no tiene una categoría asociada.");

    for (const item of tabs) {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    }

    renderCategory(categoryKey);
  });
}

renderCategory("planas");

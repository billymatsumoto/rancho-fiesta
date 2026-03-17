const businessConfig = {
  toastUrl: "https://order.toasttab.com/online/rancho-fiesta",
  doorDashUrl: "https://www.doordash.com/store/rancho-fiesta-mansfield-2456294/",
  phone: "(419) 774-1744",
  cateringEmail: "",
  careersEmail: "",
};

const menuShowcaseData = [
  {
    menuId: "house",
    tag: "House favorite",
    title: "Mole chicken",
    src: "assets/menu-items/mole-chicken.png",
    alt: "Braised chicken in mole sauce with rice",
  },
  {
    menuId: "starters",
    tag: "Starter favorite",
    title: "Street taco",
    src: "assets/menu-items/al-pastor-taco.png",
    alt: "Street taco with grilled pork, pineapple, and salsa verde",
  },
  {
    menuId: "chicken",
    tag: "Chicken favorite",
    title: "Enchiladas verdes",
    src: "assets/menu-items/enchiladas-verdes.jpeg",
    alt: "Enchiladas verdes topped with salsa verde and queso fresco",
  },
  {
    menuId: "veggie",
    tag: "Veggie-friendly",
    title: "Chile rellenos",
    src: "assets/menu-items/chile-rellenos.png",
    alt: "Chile rellenos with rice and salad",
  },
  {
    menuId: "starters",
    tag: "Soup favorite",
    title: "Pozole rojo",
    src: "assets/menu-items/pozole-rojo.png",
    alt: "Pozole rojo with hominy, radish, and lime",
  },
  {
    menuId: "house",
    tag: "Comfort favorite",
    title: "Tamales",
    src: "assets/menu-items/tamales.png",
    alt: "Tamales served with salsa verde",
  },
  {
    menuId: "house",
    tag: "House favorite",
    title: "Carnitas",
    src: "assets/menu-items/carnitas-bowl.png",
    alt: "Carnitas topped with cilantro, onions, and lime",
  },
  {
    menuId: "steak",
    tag: "Steak favorite",
    title: "Carne asada tacos",
    src: "assets/menu-items/carne-asada-tacos.png",
    alt: "Carne asada tacos with pico de gallo and guacamole",
  },
  {
    menuId: "starters",
    tag: "Soup favorite",
    title: "Tortilla soup",
    src: "assets/menu-items/tortilla-soup.png",
    alt: "Tortilla soup topped with avocado, crema, and tortilla strips",
  },
  {
    menuId: "seafood",
    tag: "Seafood favorite",
    title: "Ceviche",
    src: "assets/menu-items/ceviche.jpeg",
    alt: "Ceviche with white fish, red onion, and peppers",
  },
];

const menuData = [
  {
    id: "starters",
    label: "Starters",
    range: "Chips, queso, tacos",
    title: "Start with something for the table.",
    description: "Queso, guacamole, nachos, and a few easy favorites that get everybody settled in fast.",
    image: {
      src: "assets/menu-items/tortilla-soup.png",
      alt: "Representative Rancho Fiesta starter with tortilla soup toppings",
    },
    feature: {
      badge: "Favorite starter",
      title: "Cheese Dip",
      note: "Always a strong opening order.",
    },
    items: [
      { code: "Dip", name: "Cheese Dip", price: "$5.75" },
      { code: "Dip", name: "Guacamole Dip", price: "$5.75" },
      { code: "App", name: "Queso Fundido", price: "$10.29" },
      { code: "Nachos", name: "Grill Steak Nachos", price: "$10.69" },
      { code: "Nachos", name: "Shrimp Nachos", price: "$12.69" },
      { code: "Taco", name: "Tacos De Birria", price: "$14.29" },
    ],
  },
  {
    id: "lunch",
    label: "Lunch 1-20",
    range: "Quick lunch plates",
    title: "Lunch plates that make deciding easy.",
    description: "The kind of numbered lunches regulars already know: quick, filling, and easy to come back for.",
    image: {
      src: "assets/menu-items/enchiladas-verdes.jpeg",
      alt: "Representative Rancho Fiesta lunch plate with enchiladas verdes",
    },
    feature: {
      badge: "Lunch favorite",
      title: "L20 Lunch Molcajete",
      note: "A bigger lunch when a small plate is not enough.",
    },
    items: [
      { code: "L1", name: "Chimichanga", price: "$12.49" },
      { code: "L5", name: "Chile Relleno & Taco", price: "$10.99" },
      { code: "L10", name: "Burrito & Enchilada Special", price: "$10.99" },
      { code: "L14", name: "Lunch Fajita Special", price: "$13.49" },
      { code: "L19", name: "Pollo A La Piña", price: "$14.99" },
      { code: "L20", name: "Lunch Molcajete", price: "$16.99" },
    ],
  },
  {
    id: "combos",
    label: "Combo 1-18",
    range: "Classic combo plates",
    title: "The combinations people order by memory.",
    description: "Tacos, enchiladas, burritos, chalupas, and chile rellenos paired up the way longtime customers expect.",
    image: {
      src: "assets/menu-items/chile-rellenos.png",
      alt: "Representative Rancho Fiesta combo plate with chile rellenos",
    },
    feature: {
      badge: "Classic pick",
      title: "C#9 Burrito, Enchilada & Taco",
      note: "A combo plate that speaks for itself.",
    },
    items: [
      { code: "C#1", name: "One Taco, 2 Enchi & Rice", price: "$11.49" },
      { code: "C#3", name: "One Enchi, One Taco, One Chile Relleno", price: "$11.49" },
      { code: "C#9", name: "Burrito, Enchilada & Taco", price: "$11.49" },
      { code: "C#12", name: "Enchi, Burrito & Chile Relleno", price: "$12.49" },
      { code: "C#17", name: "Chalupa, Burrito & Taco", price: "$12.49" },
      { code: "C#18", name: "Chimichanga Combo", price: "$13.99" },
    ],
  },
  {
    id: "veggie",
    label: "Veggie 19-22+",
    range: "Vegetarian favorites",
    title: "Vegetarian plates that still feel full and satisfying.",
    description: "Dedicated veggie combinations, quesadillas, and fajitas instead of one token option.",
    image: {
      src: "assets/menu-items/chile-rellenos.png",
      alt: "Representative Rancho Fiesta plate for vegetarian favorites",
    },
    feature: {
      badge: "Vegetarian pick",
      title: "Vegetarian Fajitas",
      note: "A real dinner option, not an afterthought.",
    },
    items: [
      { code: "V#19", name: "Bean Burrito, Cheese Enchi & Bean Toast", price: "$11.49" },
      { code: "V#20", name: "Chalupa, Cheese Enchi & Beans", price: "$11.49" },
      { code: "V#22", name: "Chile Relleno, Cheese Enchi, Rice & Beans", price: "$11.49" },
      { code: "Veg", name: "Vegetarian Fajitas", price: "$12.49" },
      { code: "Veg", name: "Vegetarian Quesadilla Dinner", price: "$11.99" },
      { code: "Veg", name: "Black Bean Quesadilla", price: "$11.99" },
    ],
  },
  {
    id: "house",
    label: "House 24-42",
    range: "House specialties",
    title: "Signature plates with the Rancho Fiesta name on them.",
    description: "This is where the menu opens up with bigger personality, broader flavors, and house specialties people remember.",
    image: {
      src: "assets/menu-items/carnitas-bowl.png",
      alt: "Representative Rancho Fiesta house specialty with carnitas",
    },
    feature: {
      badge: "House favorite",
      title: "25. Rancho Fiesta Special",
      note: "A natural signature dish to spotlight.",
    },
    items: [
      { code: "#25", name: "Rancho Fiesta Special", price: "$15.29" },
      { code: "#26", name: "Guadalajara Special", price: "$14.29" },
      { code: "#29", name: "Enchiladas Supremas", price: "$14.29" },
      { code: "#33", name: "Chimichangas", price: "$14.99" },
      { code: "#35", name: "Carnitas", price: "$15.99" },
      { code: "#41", name: "Quesadilla Fajita", price: "$15.49" },
    ],
  },
  {
    id: "fajitas",
    label: "Fajitas 43-48",
    range: "Sizzling skillets",
    title: "Fajitas that announce themselves the second they land.",
    description: "Steak, chicken, shrimp, and mixed fajitas built for big cravings and bigger tables.",
    image: {
      src: "assets/menu-items/carne-asada-tacos.png",
      alt: "Representative Rancho Fiesta grilled steak plate for fajita favorites",
    },
    feature: {
      badge: "Most ordered",
      title: "43. Fajitas Texanas",
      note: "A big skillet and an easy crowd-pleaser.",
    },
    items: [
      { code: "#43", name: "Fajitas Texanas", price: "$21.99" },
      { code: "#44", name: "Steak Fajitas", price: "$19.99" },
      { code: "#45", name: "Chicken Fajitas", price: "$19.99" },
      { code: "#46", name: "Fajitas Supremas", price: "$22.99" },
      { code: "#47", name: "Carnitas Fajitas", price: "$18.99" },
      { code: "#48", name: "Shrimp Fajitas", price: "$21.99" },
    ],
  },
  {
    id: "steak",
    label: "Steak 49-60",
    range: "Steak and carne asada",
    title: "Steak plates when you want something heavier.",
    description: "Carne asada, tacos, burritos, and bigger steak-driven dinners for a hungrier crowd.",
    image: {
      src: "assets/menu-items/carne-asada-tacos.png",
      alt: "Representative Rancho Fiesta steak plate with carne asada tacos",
    },
    feature: {
      badge: "Steak favorite",
      title: "54. Carne Asada",
      note: "Straightforward, familiar, and easy to crave again.",
    },
    items: [
      { code: "#49", name: "Burritos Al Carbon", price: "$14.99" },
      { code: "#50", name: "Alambre", price: "$16.99" },
      { code: "#51", name: "Steak Poblano", price: "$19.99" },
      { code: "#54", name: "Carne Asada", price: "$19.99" },
      { code: "#56", name: "Tacos De Carne Asada", price: "$14.99" },
      { code: "#60", name: "Nachos Locos", price: "$15.99" },
    ],
  },
  {
    id: "chicken",
    label: "Chicken 61-73",
    range: "Chicken classics",
    title: "Chicken favorites people come back for.",
    description: "Comforting, familiar, and full of repeat-order favorites from burritos to enchiladas to rice bowls.",
    image: {
      src: "assets/menu-items/mole-chicken.png",
      alt: "Representative Rancho Fiesta chicken plate with mole sauce",
    },
    feature: {
      badge: "Chicken favorite",
      title: "64. Enchiladas Verdes",
      note: "One of the most talked-about favorites.",
    },
    items: [
      { code: "#61", name: "Fiesta Burrito", price: "$14.49" },
      { code: "#62", name: "Enchiladas Tapatias", price: "$13.99" },
      { code: "#64", name: "Enchiladas Verdes", price: "$13.99" },
      { code: "#67", name: "Pollo A La Piña", price: "$15.29" },
      { code: "#71", name: "Arroz Con Pollo", price: "$14.99" },
      { code: "#73", name: "Pollo Al Mango", price: "$14.99" },
    ],
  },
  {
    id: "seafood",
    label: "Seafood 74-81",
    range: "Fish and shrimp",
    title: "Seafood plates with a little extra range.",
    description: "Fish tacos, shrimp enchiladas, and seafood dinners for when tacos and burritos are not the move.",
    image: {
      src: "assets/menu-items/ceviche.jpeg",
      alt: "Representative Rancho Fiesta seafood plate with ceviche",
    },
    feature: {
      badge: "Seafood favorite",
      title: "75. Tacos De Pescado",
      note: "Bright, fresh, and easy to feature.",
    },
    items: [
      { code: "#74", name: "Shrimp Enchiladas", price: "$14.99" },
      { code: "#75", name: "Tacos De Pescado", price: "$15.79" },
      { code: "#76", name: "Tacos De Camarones", price: "$15.99" },
      { code: "#78", name: "Shrimp Chimichanga", price: "$15.99" },
      { code: "#80", name: "Arroz Con Camaron", price: "$15.99" },
      { code: "#81", name: "Tilapia San Carlos", price: "$15.79" },
    ],
  },
  {
    id: "dessert",
    label: "Desserts",
    range: "Something sweet",
    title: "Save room for the sweet finish.",
    description: "Churros, fried ice cream, sopapillas, and a few easy add-ons for dessert people.",
    image: {
      src: "assets/dessert-tray.svg",
      alt: "Illustrated placeholder of churros and dessert",
    },
    feature: {
      badge: "Sweet favorite",
      title: "Churros",
      note: "A warm finish and an easy extra add-on.",
    },
    items: [
      { code: "Sweet", name: "Banana Chimichanga", price: "$5.09" },
      { code: "Sweet", name: "Cheese Cake Chimichanga", price: "$6.49" },
      { code: "Sweet", name: "Fried Ice Cream", price: "$5.79" },
      { code: "Sweet", name: "Sopapillas", price: "$4.09" },
      { code: "Sweet", name: "Sopapillas w/ Ice Cream", price: "$4.79" },
      { code: "Sweet", name: "Churros", price: "$6.09" },
    ],
  },
];

const formTemplates = {
  catering: {
    email: () => businessConfig.cateringEmail,
    subject: "Rancho Fiesta catering inquiry",
    buildBody: (data) => [
      "Rancho Fiesta catering inquiry",
      "",
      `Name: ${data.name || ""}`,
      `Email: ${data.email || ""}`,
      `Phone: ${data.phone || ""}`,
      `Event date: ${data.eventDate || ""}`,
      `Guest count: ${data.guestCount || ""}`,
      `Style: ${data.style || ""}`,
      "",
      "Details:",
      data.details || "",
    ].join("\n"),
    successMessage: "Thanks. Your catering request is ready to send.",
  },
  careers: {
    email: () => businessConfig.careersEmail,
    subject: "Rancho Fiesta career interest",
    buildBody: (data) => [
      "Rancho Fiesta career interest",
      "",
      `Name: ${data.name || ""}`,
      `Email: ${data.email || ""}`,
      `Phone: ${data.phone || ""}`,
      `Role interest: ${data.role || ""}`,
      `Availability: ${data.availability || ""}`,
      `Experience: ${data.experience || ""}`,
      "",
      "Why Rancho Fiesta / notes:",
      data.details || "",
    ].join("\n"),
    successMessage: "Thanks. Your application details are ready to send.",
  },
};

function renderMenuNav(activeId) {
  const nav = document.getElementById("menu-nav");
  nav.innerHTML = "";

  menuData.forEach((section) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `menu-button${section.id === activeId ? " is-active" : ""}`;
    button.setAttribute("aria-pressed", String(section.id === activeId));
    button.dataset.menuId = section.id;
    button.innerHTML = `<strong>${section.label}</strong>`;
    nav.appendChild(button);
  });
}

function renderMenuShowcase(activeId) {
  const showcase = document.getElementById("menu-showcase");

  showcase.innerHTML = menuShowcaseData
    .map(
      (entry) => `
        <button
          type="button"
          class="menu-showcase-card${entry.menuId === activeId ? " is-active" : ""}"
          data-menu-id="${entry.menuId}"
          aria-pressed="${String(entry.menuId === activeId)}"
        >
          <img src="${entry.src}" alt="${entry.alt}" />
          <span class="menu-showcase-body">
            <span class="menu-showcase-tag">${entry.tag}</span>
            <strong>${entry.title}</strong>
          </span>
        </button>
      `
    )
    .join("");
}

function renderMenuStage(activeId) {
  const stage = document.getElementById("menu-stage");
  const section = menuData.find((entry) => entry.id === activeId) || menuData[0];

  stage.innerHTML = `
    <div class="menu-stage-inner">
      <div class="menu-stage-head">
        <figure class="menu-feature">
          <img src="${section.image.src}" alt="${section.image.alt}" />
          <figcaption>
            <span class="feature-badge">${section.feature.badge}</span>
            <h4>${section.feature.title}</h4>
            <p>${section.feature.note}</p>
          </figcaption>
        </figure>
        <div class="menu-stage-copy">
          <span class="menu-sub">${section.label}</span>
          <h3>${section.title}</h3>
          <p>${section.description}</p>
        </div>
      </div>
      <div class="menu-grid">
        ${section.items
          .map(
            (item) => `
              <article class="menu-ticket">
                <span class="plate-code">${item.code}</span>
                <h4>${item.name}</h4>
                <span class="price">${item.price}</span>
              </article>
            `
          )
          .join("")}
      </div>
      <div class="menu-source">
        See the full online menu and order directly on <a href="${businessConfig.toastUrl}" target="_blank" rel="noreferrer">Toast</a>.
      </div>
    </div>
  `;
}

function setupMenu() {
  let activeId = menuData[0].id;
  const showcase = document.getElementById("menu-showcase");
  const nav = document.getElementById("menu-nav");

  function setActiveMenu(nextId) {
    activeId = nextId;
    renderMenuShowcase(activeId);
    renderMenuNav(activeId);
    renderMenuStage(activeId);
  }

  function handleSelection(event) {
    const button = event.target.closest("[data-menu-id]");
    if (!button) {
      return;
    }

    setActiveMenu(button.dataset.menuId);
  }

  setActiveMenu(activeId);
  showcase.addEventListener("click", handleSelection);
  nav.addEventListener("click", handleSelection);
}

function serializeForm(form) {
  return Object.fromEntries(new FormData(form).entries());
}

async function writeClipboard(text) {
  if (!navigator.clipboard?.writeText) {
    return false;
  }

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function buildMailto(email, subject, body) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function setupForms() {
  document.querySelectorAll(".inquiry-form").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const type = form.dataset.formType;
      const template = formTemplates[type];
      const status = form.querySelector(".form-status");
      const values = serializeForm(form);
      const body = template.buildBody(values);
      const email = template.email();

      if (email) {
        window.location.href = buildMailto(email, template.subject, body);
        status.textContent = `${template.successMessage} Your email app should open next.`;
      } else {
        const copied = await writeClipboard(body);
        status.textContent = copied
          ? `${template.successMessage} The details were copied so they can be pasted into an email or text.`
          : `${template.successMessage} Please copy the details and send them to the restaurant.`;
      }

      form.reset();
    });
  });
}

function setupReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function setupMobileChrome() {
  const mobileQuery = window.matchMedia("(max-width: 760px)");
  let lastScrollY = window.scrollY;
  let ticking = false;

  function syncChrome() {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;

    if (!mobileQuery.matches || currentScrollY <= 80 || delta < -12) {
      document.body.classList.remove("mobile-chrome-hidden");
    } else if (delta > 12) {
      document.body.classList.add("mobile-chrome-hidden");
    }

    lastScrollY = currentScrollY;
    ticking = false;
  }

  function requestSync() {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(syncChrome);
  }

  function resetChrome() {
    document.body.classList.remove("mobile-chrome-hidden");
    lastScrollY = window.scrollY;
  }

  window.addEventListener("scroll", requestSync, { passive: true });

  if (typeof mobileQuery.addEventListener === "function") {
    mobileQuery.addEventListener("change", resetChrome);
  } else {
    mobileQuery.addListener(resetChrome);
  }

  resetChrome();
}

setupMenu();
setupForms();
setupReveals();
setupMobileChrome();

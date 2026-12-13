// SUNDAY THEORY — interactive behaviours
const menuData = {
  coffee: {
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
    alt: "Iced coffee in a glass",
    items: [
      ["Brown sugar oat latte","Double espresso, oat milk, house-made brown sugar.","₹220"],
      ["Cloud nine cappuccino","Silky microfoam, rich espresso, a little cocoa.","₹190"],
      ["Cold brew tonic","Slow-steeped coffee, sparkling tonic, citrus.","₹210"],
      ["Vanilla bean matcha","Bright matcha, creamy milk, real vanilla.","₹240"]
    ]
  },
  bakery: {
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85",
    alt: "Freshly baked pastries and bread",
    items: [
      ["Pistachio morning bun","Flaky, buttery layers with pistachio sugar.","₹180"],
      ["The really good brownie","Dark chocolate, soft centre, sea salt.","₹160"],
      ["Lemon cloud cake","Light sponge, lemon curd, soft cream.","₹210"],
      ["Butter croissant","Golden, crisp edges and a soft middle.","₹140"]
    ]
  },
  signature: {
    image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
    alt: "A signature iced coffee drink",
    items: [
      ["The Sunday Cloud","Espresso, vanilla cream and a little cinnamon.","₹260"],
      ["Orange espresso fizz","Bright orange, sparkling water and espresso.","₹230"],
      ["Lavender white mocha","White chocolate, espresso and floral lavender.","₹250"],
      ["Cookie butter shake","Vanilla ice cream, cookie butter, espresso.","₹280"]
    ]
  }
};

const menuTabs = document.querySelectorAll(".menu-tab");
const menuList = document.getElementById("menu-list");
const menuImage = document.getElementById("menu-image");

function renderMenu(category) {
  const data = menuData[category];
  if (!data || !menuList || !menuImage) return;
  menuImage.src = data.image;
  menuImage.alt = data.alt;
  menuList.replaceChildren();
  data.items.forEach(([name, description, price]) => {
    const article = document.createElement("article");
    article.className = "menu-item";
    const details = document.createElement("div");
    const heading = document.createElement("h3");
    const paragraph = document.createElement("p");
    const amount = document.createElement("strong");
    heading.textContent = name;
    paragraph.textContent = description;
    amount.textContent = price;
    details.append(heading, paragraph);
    article.append(details, amount);
    menuList.append(article);
  });
}
menuTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    menuTabs.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.category);
  });
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}));

// Contact form validation and WhatsApp handoff (demo; no backend)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Please complete all fields with a valid email address.";
    return;
  }
  const text = `Hello Sunday Theory!%0AName: ${encodeURIComponent(name.value.trim())}%0AEmail: ${encodeURIComponent(email.value.trim())}%0AMessage: ${encodeURIComponent(message.value.trim())}`;
  formStatus.textContent = "Opening WhatsApp with your note…";
  window.open(`https://wa.me/918640070690?text=${text}`, "_blank", "noopener,noreferrer");
});

// Subtle reveal-on-scroll motion
const revealTargets = document.querySelectorAll(
  ".story-grid,.section-heading,.menu-content,.signature-grid,.gallery-grid,.quote-section,.visit-grid,.contact-form"
);
revealTargets.forEach(element => element.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => observer.observe(element));
} else {
  revealTargets.forEach(element => element.classList.add("visible"));
}

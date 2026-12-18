// Routing
// -----------------------------
const sections = Array.from(document.querySelectorAll("main section"));
const menuLinks = Array.from(document.querySelectorAll("[data-route]"));

const loginLink = document.getElementById("loginLink");
const logoutLink = document.getElementById("logoutLink");

function setActive(hash) {
  const id = (hash || "#home").replace("#", "");

  sections.forEach(section => {
    section.classList.toggle("active", section.id === id);
  });

  menuLinks.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + id
    );
  });

  const loggedIn = !!localStorage.getItem("scrapyUser");

  loginLink.style.display = loggedIn ? "none" : "";
  logoutLink.style.display = loggedIn ? "" : "none";
}

window.addEventListener("hashchange", () => {
  setActive(location.hash);
});

setActive(location.hash);

// -----------------------------
// Home Price Table
// -----------------------------
const priceTbody = document.querySelector("#priceTable tbody");

function renderPrices() {
  if (!priceTbody) return;

  priceTbody.innerHTML = "";

  Object.entries(pricePerKg).forEach(([item, info]) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${item}</td>
      <td>₹${info.price}/kg</td>
      <td>${info.range}</td>
    `;

    priceTbody.appendChild(tr);
  });
}

renderPrices();

// -----------------------------
// Popular Categories
// -----------------------------
const popularCats = document.getElementById("popularCats");

if (popularCats) {
  popularCats.innerHTML = Object.keys(pricePerKg)
    .map(
      category => `
      <div class="card">
        <h3>${category}</h3>
        <img src="${pricePerKg[category].image}" alt="${category}" style="width: 95%; height:65%; object-fit:cover;" >
        <p class="muted">
          Est. ₹${pricePerKg[category].price}/kg •
          ${pricePerKg[category].range}
        </p>

        <a
          class="btn secondary"
          href="#buy"
          onclick="document.getElementById('buyCategory').value='${category}'"
        >
          Browse
        </a>
      </div>
    `
    )
    .join("");
}

// -----------------------------
// Buy Section
// -----------------------------
const buyList = document.getElementById("buyList");
const buyCategory = document.getElementById("buyCategory");
const buyCity = document.getElementById("buyCity");

function renderBuy(items) {
  if (!buyList) return;

  buyList.innerHTML = items
    .map(
      item => `
      <div class="card">
        <h3>${item.title}</h3>

        <p class="muted">
          ${item.type} • ${item.city}
        </p>

        <p>
          <strong>${item.kg} kg</strong>
          @ ₹${item.pricePerKg}/kg
        </p>

        <p>
          Total:
          <strong>
            ₹${(item.kg * item.pricePerKg).toFixed(0)}
          </strong>
        </p>

        <button class="btn">
          Contact Seller
        </button>
      </div>
    `
    )
    .join("");
}

renderBuy(sampleListings);

const applyBuyFiltersBtn =
  document.getElementById("applyBuyFilters");

if (applyBuyFiltersBtn) {
  applyBuyFiltersBtn.addEventListener("click", () => {
    const selectedCategory = buyCategory.value;
    const cityValue = buyCity.value
      .trim()
      .toLowerCase();

    const filtered = sampleListings.filter(item => {
      const categoryMatch =
        !selectedCategory ||
        item.type === selectedCategory;

      const cityMatch =
        !cityValue ||
        item.city.toLowerCase().includes(cityValue);

      return categoryMatch && cityMatch;
    });

    renderBuy(filtered);
  });
}

// -----------------------------
// Sell Form
// -----------------------------
const sellForm = document.getElementById("sellForm");
const estimateCard =
  document.getElementById("estimateCard");

if (sellForm) {
  sellForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = Object.fromEntries(
      new FormData(sellForm).entries()
    );

    const type = formData.type;
    const weight = parseFloat(formData.weight || "0");
    const city = formData.city;
    const mode = formData.mode;
    const imag = formData.imag;
    const rate =
      pricePerKg[type]?.price || 0;

    const estimate = Math.max(
      0,
      rate * weight
    );
// &nbsp means space bar
// <p><img src="${imag}" alt="${type}" style="width: 95%; height:65%; object-fit:cover;"></p>
    estimateCard.style.display = "block";

    estimateCard.innerHTML = `
      <h3>Estimated Offer</h3>

      <p>
        <strong>Type:</strong> ${type}
        &nbsp;&nbsp;
        <strong>Weight:</strong>
        ${weight.toFixed(1)} kg
      </p>

      <p>
        <strong>Base Rate:</strong>
        ₹${rate}/kg
        <span class="pill">
          Placeholder Pricing
        </span>
      </p>

      <p>
        <strong>Location:</strong>
        ${city}
        &nbsp;&nbsp;
        <strong>Mode:</strong>
        ${mode}
      </p>

      <div
        style="
          margin-top:8px;
          padding:12px;
          background:#f1f8e9;
          border:1px solid #dcedc8;
          border-radius:8px;
        "
      >
        <p>
          <strong>
            Estimated Total:
            ₹${estimate.toFixed(0)}
          </strong>
        </p>

        <p class="notice">
          Final amount may vary based on
          purity, contamination,
          transportation, and market rates.
        </p>
      </div>

      <div
        style="
          margin-top:12px;
          display:flex;
          gap:10px;
        "
      >
        <button
          class="btn success"
          id="confirmSell"
        >
          Request Pickup
        </button>

        <button
          class="btn secondary"
          id="saveDraft"
        >
          Save Draft
        </button>
      </div>
    `;

    // Request Pickup
    document
      .getElementById("confirmSell")
      .addEventListener("click", () => {
        alert(
          "Pickup request submitted!!"
        );
      });

    // Save Draft
    document
      .getElementById("saveDraft")
      .addEventListener("click", () => {
        const drafts = JSON.parse(
          localStorage.getItem("scrapyDrafts") ||
            "[]"
        );

        drafts.push({
          createdAt: Date.now(),
          ...formData,
          estimate
        });

        localStorage.setItem(
          "scrapyDrafts",
          JSON.stringify(drafts)
        );

        alert(
          "Draft saved locally (Demo)."
        );
      });
  });
}

// -----------------------------
// Clear Sell Form
// -----------------------------
const clearSellBtn =
  document.getElementById("clearSell");

if (clearSellBtn) {
  clearSellBtn.addEventListener(
    "click",
    () => {
      sellForm.reset();

      estimateCard.style.display = "none";
      estimateCard.innerHTML = "";
    }
  );
}

// -----------------------------
// DIY Ideas
// -----------------------------
const diyGrid =
  document.getElementById("diyGrid");
const diyCard =
  document.getElementById("diyCard");

function renderDIY() {
  if (!diyGrid) return;

  diyGrid.innerHTML = diyIdeas
    .map(
      idea => `
      <div class="card">
        <h3>${idea.title}</h3>

        <p>
        <img src="${idea.image}" alt="${idea.title}" style="width:210px; height:290px; object-fit:cover;">
        </p>

        <div>
        <p class="muted">
          Materials:
          ${idea.materials}
        </p>
        <p class="notice">
          Difficulty:
          ${idea.difficulty}
        </p>
        </div>
         <div
        style="
          margin-top:12px;
          display:flex;
          gap:10px;">
        <button
          class="btn success"
          id="buybtn"
        >
          BUY
        </button>

        <button
          class="btn secondary"
          id="DIY"
        >
          DIY
        </button>
      </div>
      </div>
    `
    )
    .join("");
}
renderDIY();
const diybtn =
  document.getElementById("DIY");
if(diybtn){
  diybtn.addEventListener(
    "click",
    ()=>{

      diyCard.style.display = "block";

  diyCard.innerHTML = `
    <h3>DIY steps</h3>
    <div
        style="
          margin-top:8px;
          padding:12px;
          background:#f1f8e9;
          border:1px solid #dcedc8;
          border-radius:8px;
        "
      >
    <p> ${idea.steps}
    </p>
    </div>
  `;

    }
  )
}
const buybtn =document.getElementById("buybtn");
if(buybtn){
  buybtn.addEventListener("click", () => {
    alert(
      "Buy request submitted!!"
    );
  });
}


// -----------------------------
// Login
// -----------------------------
const loginForm =
  document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener(
    "submit",
    event => {
      event.preventDefault();

      const data = Object.fromEntries(
        new FormData(loginForm).entries()
      );

      localStorage.setItem(
        "scrapyUser",
        JSON.stringify({
          email: data.email
        })
      );

      location.hash = "#home";
      setActive("#home");

      alert(
        "Logged in successfully (Demo)."
      );
    }
  );
}

// -----------------------------
// Logout
// -----------------------------
if (logoutLink) {
  logoutLink.addEventListener(
    "click",
    event => {
      event.preventDefault();

      localStorage.removeItem(
        "scrapyUser"
      );

      location.hash = "#home";
      setActive("#home");

      alert("Logged out.");
    }
  );
}

// -----------------------------
// Utility Function
// -----------------------------
function safe(str) {
  return String(str)
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

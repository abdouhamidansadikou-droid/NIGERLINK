
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const categoryButtons = document.querySelectorAll(".category");
  const businessList = document.getElementById("businessList");
  const emptyMessage = document.getElementById("emptyMessage");
  const cityFilter = document.getElementById("cityFilter");

  const popularList = document.getElementById("popularList");
  const recommendedList = document.getElementById("recommendedList");
  const subscriptionsList = document.getElementById("mySubscriptionsList");
  const newProductsList = document.getElementById("newProductsList");

  const SUBSCRIPTIONS_KEY = "nigerlink_subscriptions";
  const REPORTS_KEY = "nigerlink_reports";

  let selectedCategory = "";
  let approvedBusinesses = [];

  function readStorage(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (error) {
      return [];
    }
  }

  function saveStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  function getSubscriptions() {
    return readStorage(SUBSCRIPTIONS_KEY);
  }

  function getBusinessId(item) {
    return String(item.id || item.businessName || "");
  }

  function isFollowing(item) {
    const id = getBusinessId(item);
    return getSubscriptions().some(sub => String(sub.id) === id);
  }

  function getFollowerCount(item) {
    const id = getBusinessId(item);
    const subscriptions = getSubscriptions();

    return subscriptions.filter(sub => String(sub.id) === id).length;
  }

  function getCategory(type) {
    const value = (type || "").toLowerCase();

    const categories = {
      commerce: "commerce",
      restauration: "restauration",
      restaurant: "restauration",
      services: "services",
      service: "services",
      entreprise: "entreprises",
      entreprises: "entreprises",
      artisanat: "commerce"
    };

    return categories[value] || "autre";
  }

  function getTrustBadge(item) {
    const status = (
      item.certificationStatus ||
      item.verificationStatus ||
      item.certification ||
      ""
    ).toString().toLowerCase();

    if (status.includes("certifi")) {
      return "Boutique certifiée";
    }

    if (
      status.includes("identifi") ||
      item.phoneVerified === true ||
      item.verified === true
    ) {
      return "Boutique identifiée";
    }

    return "";
  }

  function createBusinessCard(item) {
    const card = document.createElement("article");
    card.className = "business-card";

    const id = getBusinessId(item);

    card.dataset.name = (
      (item.businessName || "") + " " +
      (item.city || "") + " " +
      (item.businessType || "") + " " +
      (item.description || "")
    ).toLowerCase();

    card.dataset.category = getCategory(item.businessType);
    card.dataset.city = item.city || "";

    const title = document.createElement("h3");
    title.textContent = item.businessName || "Commerce";

    const description = document.createElement("p");
    description.textContent =
      item.description || item.businessType || "Activité commerciale";

    const city = document.createElement("span");
    city.textContent = item.city || "Ville non précisée";

    const badgeText = getTrustBadge(item);

    card.append(title, description, city);

    if (badgeText) {
      const badge = document.createElement("span");
      badge.className = "trust-badge";
      badge.textContent = "✓ " + badgeText;
      card.appendChild(badge);
    }

    const count = document.createElement("p");
    count.className = "follow-count";
    count.textContent = getFollowerCount(item) + " abonné(s)";

    const actions = document.createElement("div");
    actions.className = "business-actions";

    const followButton = document.createElement("button");
    followButton.className = "follow-button";
    followButton.textContent = isFollowing(item)
      ? "✓ Abonné"
      : "S'abonner";

    if (isFollowing(item)) {
      followButton.classList.add("following");
    }

    followButton.addEventListener("click", function () {
      toggleSubscription(item);
    });

    const detailsLink = document.createElement("a");
    detailsLink.className = "details-button";
    detailsLink.href = "fiche-boutique.html?id=" +
      encodeURIComponent(id);
    detailsLink.textContent = "Voir la boutique";

    const shareButton = document.createElement("button");
    shareButton.className = "share-button";
    shareButton.textContent = "Partager";

    shareButton.addEventListener("click", function () {
      shareBusiness(item);
    });

    const reportButton = document.createElement("button");
    reportButton.className = "report-button";
    reportButton.textContent = "Signaler";

    reportButton.addEventListener("click", function () {
      reportBusiness(item);
    });

    actions.append(
      followButton,
      detailsLink,
      shareButton,
      reportButton
    );

    card.append(count, actions);

    return card;
  }

  function toggleSubscription(item) {
    const subscriptions = getSubscriptions();
    const id = getBusinessId(item);

    const index = subscriptions.findIndex(
      sub => String(sub.id) === id
    );

    if (index >= 0) {
      subscriptions.splice(index, 1);
    } else {
      subscriptions.push({
        id: id,
        businessName: item.businessName || "Commerce",
        city: item.city || "",
        date: new Date().toISOString()
      });
    }

    saveStorage(SUBSCRIPTIONS_KEY, subscriptions);
    renderAll();
  }

  function shareBusiness(item) {
    const url = new URL(
      "fiche-boutique.html?id=" +
      encodeURIComponent(getBusinessId(item)),
      window.location.href
    ).href;

    const message =
      "Découvrez " + (item.businessName || "cette boutique") +
      " sur NIGERLINK : " + url;

    const whatsappUrl =
      "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappUrl, "_blank");
  }

  function reportBusiness(item) {
    const reason = prompt(
      "Pourquoi souhaitez-vous signaler cette boutique ?"
    );

    if (!reason || !reason.trim()) return;

    const reports = readStorage(REPORTS_KEY);

    reports.push({
      businessId: getBusinessId(item),
      businessName: item.businessName || "Commerce",
      reason: reason.trim(),
      date: new Date().toISOString(),
      status: "En attente"
    });

    saveStorage(REPORTS_KEY, reports);

    alert("Votre signalement a été enregistré sur cet appareil.");
  }

  function loadApprovedBusinesses() {
    const requests = readStorage("nigerlink_requests");

    approvedBusinesses = requests.filter(
      item => item.status === "Validée"
    );

    document.querySelectorAll(".approved-business").forEach(card => {
      card.remove();
    });

    approvedBusinesses.forEach(item => {
      const card = createBusinessCard(item);
      card.classList.add("approved-business");
      businessList.appendChild(card);
    });
  }

  function filterResults() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedCity = cityFilter.value.toLowerCase();

    const cards = document.querySelectorAll(".business-card");
    let visibleCount = 0;

    cards.forEach(card => {
      const name = (card.dataset.name || "").toLowerCase();
      const category = card.dataset.category || "";
      const city = (card.dataset.city || "").toLowerCase();

      const matchesSearch = name.includes(query);
      const matchesCategory =
        selectedCategory === "" || category === selectedCategory;
      const matchesCity =
        selectedCity === "" || city === selectedCity;

      const visible =
        matchesSearch && matchesCategory && matchesCity;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    emptyMessage.hidden = visibleCount !== 0;
  }

  function renderPopular() {
    popularList.innerHTML = "";

    const sorted = [...approvedBusinesses].sort(
      (a, b) => getFollowerCount(b) - getFollowerCount(a)
    );

    const popular = sorted.filter(
      item => getFollowerCount(item) > 0
    ).slice(0, 4);

    if (popular.length === 0) {
      popularList.innerHTML =
        '<p class="empty-section">Les boutiques populaires apparaîtront ici lorsque les utilisateurs commenceront à s’abonner.</p>';
      return;
    }

    popular.forEach(item => {
      popularList.appendChild(createBusinessCard(item));
    });
  }

  function renderRecommended() {
    recommendedList.innerHTML = "";

    const subscriptions = getSubscriptions();

    const recommended = approvedBusinesses
      .filter(item => !subscriptions.some(
        sub => String(sub.id) === getBusinessId(item)
      ))
      .slice(0, 4);

    if (recommended.length === 0) {
      recommendedList.innerHTML =
        '<p class="empty-section">Aucune nouvelle boutique à recommander pour le moment.</p>';
      return;
    }

    recommended.forEach(item => {
      recommendedList.appendChild(createBusinessCard(item));
    });
  }

  function renderSubscriptions() {
    subscriptionsList.innerHTML = "";

    const subscriptions = getSubscriptions();

    const followed = subscriptions
      .map(sub => approvedBusinesses.find(
        item => getBusinessId(item) === String(sub.id)
      ))
      .filter(Boolean);

    if (followed.length === 0) {
      subscriptionsList.innerHTML =
        '<p class="empty-section">Vous ne suivez encore aucune boutique.</p>';
      return;
    }

    followed.forEach(item => {
      subscriptionsList.appendChild(createBusinessCard(item));
    });
  }

  function renderNewProducts() {
    newProductsList.innerHTML = "";

    const products = readStorage("nigerlink_products");

    const latest = products
      .filter(product => product.status !== "Supprimé")
      .sort((a, b) => {
        return new Date(b.date || b.createdAt || 0) -
          new Date(a.date || a.createdAt || 0);
      })
      .slice(0, 6);

    if (latest.length === 0) {
      newProductsList.innerHTML =
        '<p class="empty-section">Les nouveautés seront affichées ici dès que les boutiques publieront leurs produits.</p>';
      return;
    }

    latest.forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";

      const title = document.createElement("h3");
      title.textContent = product.name ||
        product.productName || "Produit";

      const description = document.createElement("p");
      description.textContent = product.description || "";

      const shop = document.createElement("span");
      shop.textContent =
        product.businessName || product.shopName || "Boutique NIGERLINK";

      card.append(title, description, shop);
      newProductsList.appendChild(card);
    });
  }

  function renderAll() {
    loadApprovedBusinesses();
    filterResults();
    renderPopular();
    renderRecommended();
    renderSubscriptions();
    renderNewProducts();
  }

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const category = button.dataset.category;

      selectedCategory =
        selectedCategory === category ? "" : category;

      categoryButtons.forEach(function (item) {
        item.classList.toggle(
          "active",
          item.dataset.category === selectedCategory
        );
      });

      filterResults();
    });
  });

  searchInput.addEventListener("input", filterResults);
  cityFilter.addEventListener("change", filterResults);

  searchButton.addEventListener("click", function () {
    filterResults();
    document.getElementById("discover").scrollIntoView({
      behavior: "smooth"
    });
  });

  window.addEventListener("storage", function (event) {
    if (
      event.key === "nigerlink_requests" ||
      event.key === SUBSCRIPTIONS_KEY ||
      event.key === "nigerlink_products"
    ) {
      renderAll();
    }
  });

  renderAll();
});


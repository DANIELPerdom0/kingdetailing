const WHATSAPP_NUMBER = "16179358657";

const DEFAULT_WA_MESSAGES = {
  es: "¡Hola! 👋 Estoy interesado en una cotización para restaurar los faros de mi auto 🚗✨. ¿Me podrían indicar qué información necesitan y cuándo tienen disponibilidad?",
  en: "Hi! 👋 I'm interested in a quote to restore my headlights 🚗✨. Could you let me know what details you need and your availability?",
};

const PRICING = {
  pair: { essential: 89, advanced: 119, premium: 149 },
  single: { essential: 55, advanced: 70, premium: 85 },
};

const i18n = {
  es: {
    nav_how: "Cómo funciona",
    nav_pricing: "Tarifas",
    nav_promos: "Promos",
    nav_honesty: "Compromiso",
    nav_quote: "Cotizar gratis",
    hero_badge: "📍 Servicio móvil a domicilio en Boston y alrededores",
    hero_title:
      'Por menos de lo que cuesta un solo faro nuevo, <span class="text-amber">dejas los dos claros otra vez.</span>',
    hero_subtitle:
      "Restauración profesional de faros en tu casa o trabajo en 1 a 1,5 horas. Lijado por etapas, pulido a máquina y protección UV. Mándanos una foto y confirmamos tu nivel y precio exacto antes de reservar.",
    hero_cta_wa: "Escribir por WhatsApp",
    hero_cta_prices: "Ver precios desde $89",
    hero_zones:
      "<strong>Zonas:</strong> Boston · Newton · Waltham · Brookline · Cambridge · Somerville · Quincy",
    comp_tag: "Ahorro real vs. reemplazo",
    comp_replace_title: "Reemplazo en taller",
    comp_replace_sub: "1 faro nuevo + mano de obra",
    comp_vs: "VS",
    comp_restore_title: "Restauración KING DETAILING",
    comp_restore_sub: "Par completo a domicilio · desde",
    comp_promo:
      "🔥 Promo lanzamiento: 20% OFF primeros 10 clientes (desde $71 el par)",
    how_title: "Así de simple es recuperar tu visibilidad",
    how_sub:
      "Sin filas, sin dejar tu carro todo el día y con cotización clara antes de empezar.",
    step1_title: "Manda una foto por WhatsApp",
    step1_desc:
      "Muéstranos el estado de tus faros y dinos tu zona. Te confirmamos nivel y precio exacto antes de reservar.",
    step2_title: "Vamos a tu casa o trabajo",
    step2_desc:
      "Trabajamos en tu driveway o parqueadero en 1 a 1,5 horas mientras sigues con tu día.",
    step3_title: "Faros claros y protegidos",
    step3_desc:
      "Realizamos lijado por etapas, pulido a máquina y protección UV para recuperar transparencia y visibilidad.",
    pricing_title: "Tarifas claras por nivel de daño",
    pricing_sub:
      "Precios por par de faros delanteros a domicilio. Un solo faro: $55 (Ligero), $70 (Moderado), $85 (Severo).",
    tier1_name: "Ligero",
    per_pair: "/ par",
    tier1_promo: "20% OFF lanzamiento → $71",
    tier1_desc: "Opacidad leve, faro todavía bastante claro.",
    t1_f1: "✓ Lijado por etapas según necesidad",
    t1_f2: "✓ Pulido a máquina de claridad",
    t1_f3: "✓ Protección UV incluida",
    t1_f4: "✓ Servicio a domicilio (1 hora)",
    choose_plan: "Cotizar este nivel",
    most_popular: "Más pedido",
    tier2_name: "Moderado",
    tier2_promo: "20% OFF lanzamiento → $95",
    tier2_desc: "Amarillo u opaco visible en el lente.",
    t2_f1: "✓ Lijado húmedo por etapas para remover oxidación",
    t2_f2: "✓ Pulido a máquina de alta transparencia",
    t2_f3: "✓ Protección UV incluida",
    t2_f4: "✓ Servicio a domicilio (1–1,5 horas)",
    tier3_name: "Severo",
    tier3_promo: "20% OFF lanzamiento → $119",
    tier3_desc: "Oxidación fuerte, superficie áspera o descascarada.",
    t3_f1: "✓ Lijado profundo por etapas para capa quemada",
    t3_f2: "✓ Corte y pulido a máquina en múltiples pasos",
    t3_f3: "✓ Protección UV incluida",
    t3_f4: "✓ Servicio a domicilio (1,5 horas)",
    calc_title: "Calcula tu estimado al instante",
    calc_sub:
      "Ajusta cantidad, nivel, extras y promo para ver un estimado rápido antes de enviar tu foto.",
    calc_qty_label: "Cantidad de faros principales",
    qty_pair: "Par (2 faros)",
    qty_single: "1 solo faro",
    calc_level_label: "Estado / Nivel",
    opt_essential: "Ligero (opacidad leve)",
    opt_advanced: "Moderado (amarillo u opaco visible)",
    opt_premium: "Severo (oxidación fuerte / superficie áspera)",
    calc_extras_label: "Extras opcionales",
    extra_fog: "Luces antiniebla el par (+$40)",
    extra_tail: "Luces traseras el par (+$40)",
    extra_ceramic: "Mejora cerámica: protección UV más duradera (+$30)",
    calc_promo_label: "Promoción aplicable (no combinables)",
    promo_opt_20: "Promo 1: Primeros 10 clientes (20% OFF en par)",
    promo_opt_vis:
      "Promo 3: Paquete Visibilidad Total (faros + antiniebla -$20)",
    promo_opt_ref: "Promo 2: Referido cliente nuevo ($20 OFF)",
    promo_opt_none: "Sin descuento promocional",
    calc_note:
      "* Promociones sujetas a disponibilidad y condiciones; no se combinan entre sí.",
    sum_title: "Resumen estimado",
    sum_base: "Servicio base:",
    sum_extras: "Extras:",
    sum_discount: "Descuento promo:",
    sum_total: "Total estimado:",
    sum_disclaimer:
      "Estimado orientativo. Confirmamos nivel y precio por foto antes de reservar; si en persona el daño es mayor, avisamos antes de empezar.",
    sum_wa_btn: "Enviar estimado por WhatsApp",
    promos_title: "Promociones de lanzamiento",
    promos_sub:
      "Cupos limitados por lanzamiento. Las promociones no se combinan entre sí.",
    p1_badge: "Promo 1 · Cupo limitado",
    p1_title: "Primeros 10 clientes: 20% OFF",
    p1_high: "Ligero $71 · Moderado $95 · Severo $119",
    p1_desc:
      "Solo primeros 10 autos dentro de los 30 días de lanzamiento. A cambio aceptas foto de antes/después y dejar tu reseña en Google.",
    p2_badge: "Promo 2 · Referidos",
    p2_title: "Refiere a un amigo: $20 cada uno",
    p2_high: "$20 OFF para tu amigo · $20 de crédito para ti",
    p2_desc:
      "Válido cuando refieres a un cliente nuevo (un solo uso por amigo). Tu crédito aplica en tu siguiente servicio y no se combina con la Promo 1.",
    p3_badge: "Promo 3 · Combo",
    p3_title: "Paquete Visibilidad Total",
    p3_high: "$20 OFF en faros + luces antiniebla",
    p3_desc:
      "Combina cualquier nivel de faros + par de luces antiniebla (+$40) en el mismo auto y misma visita con $20 de descuento sobre el total.",
    video_label: "Resultado real en video",
    video_caption:
      "Antes y después real: lijado, pulido a máquina y protección UV a domicilio.",
    connect_title: "¿Listo para mejorar tu visibilidad al manejar?",
    connect_desc:
      "Mándanos una foto de tus faros por WhatsApp con tu ciudad o código postal. Te respondemos el mismo día con tu nivel y precio exacto.",
    ch_1: "⚡ Confirmación de nivel y precio por foto antes de reservar",
    ch_2: "🚗 Vamos a tu casa o trabajo en Boston y alrededores",
    ch_3: "🛡️ Transparencia total sobre lo que sí y no se puede corregir",
    btn_wa: "WhatsApp Directo",
    honesty_title: "Nuestro compromiso de honestidad",
    honesty_sub:
      "Te decimos la verdad desde la foto antes de empezar cualquier trabajo.",
    h1_title: "Mejora real, sin falsas promesas",
    h1_desc:
      'La restauración mejora notablemente la claridad y visibilidad, pero no deja los faros "como nuevos" ni corrige daños internos, grietas, humedad dentro del faro o picaduras profundas.',
    h2_title: "Revisión antes de tocar el faro",
    h2_desc:
      "Si al revisar tu auto detectamos humedad interna, grietas o daño que no sale con pulido, te lo explicamos antes de empezar para que decidas qué hacer.",
    h3_title: "Protección UV realista",
    h3_desc:
      "La protección UV incluida ayuda a retrasar que el faro vuelva a ponerse amarillo, sin promesas irreales de años fijos; para mayor duración puedes añadir la mejora cerámica (+$30).",
    h4_title: "Sin cargos sorpresa",
    h4_desc:
      "Confirmamos el precio por foto antes de reservar. Si al llegar el nivel de oxidación es mayor que en la foto, te avisamos antes de comenzar y solo cambia si estás de acuerdo.",
    footer_desc:
      "Restauración móvil de faros en Boston y áreas cercanas. Claridad, visibilidad y trato directo.",
  },
  en: {
    nav_how: "How it works",
    nav_pricing: "Pricing",
    nav_promos: "Promos",
    nav_honesty: "Honesty",
    nav_quote: "Free quote",
    hero_badge: "📍 Mobile headlight restoration in Greater Boston",
    hero_title:
      'For less than one new headlight, <span class="text-amber">get both lenses clear again.</span>',
    hero_subtitle:
      "Mobile headlight restoration at your home or workplace in 1 to 1.5 hours. Multi-stage sanding, machine polishing, and UV protection. Send a photo and we confirm your tier and exact price before booking.",
    hero_cta_wa: "Text on WhatsApp",
    hero_cta_prices: "See prices from $89",
    hero_zones:
      "<strong>Areas:</strong> Boston · Newton · Waltham · Brookline · Cambridge · Somerville · Quincy",
    comp_tag: "Real savings vs. replacement",
    comp_replace_title: "Shop replacement",
    comp_replace_sub: "1 new assembly + labor",
    comp_vs: "VS",
    comp_restore_title: "KING DETAILING restoration",
    comp_restore_sub: "Full pair mobile · starting at",
    comp_promo:
      "🔥 Launch deal: 20% OFF first 10 customers (from $71 per pair)",
    how_title: "How it works",
    how_sub:
      "No shop drop-offs, no waiting all day, and clear pricing before we start.",
    step1_title: "Send a photo on WhatsApp",
    step1_desc:
      "Show us your headlights and share your area. We confirm the exact tier and price before you book.",
    step2_title: "We come to you",
    step2_desc:
      "We work in your driveway or parking spot in 1 to 1.5 hours while you go about your day.",
    step3_title: "Clear, protected lenses",
    step3_desc:
      "Multi-stage sanding, machine polishing, and UV protection to restore lens clarity and visibility.",
    pricing_title: "Transparent pricing by condition",
    pricing_sub:
      "Prices per pair of front headlights at your location. Single headlight: $55 (Light), $70 (Moderate), $85 (Severe).",
    tier1_name: "Light",
    per_pair: "/ pair",
    tier1_promo: "20% OFF launch → $71",
    tier1_desc: "Mild haze, lens still fairly clear.",
    t1_f1: "✓ Multi-stage sanding as needed",
    t1_f2: "✓ Machine polishing for clarity",
    t1_f3: "✓ UV protection included",
    t1_f4: "✓ Mobile service (1 hour)",
    choose_plan: "Quote this tier",
    most_popular: "Most popular",
    tier2_name: "Moderate",
    tier2_promo: "20% OFF launch → $95",
    tier2_desc: "Visible yellowing or haziness on the lens.",
    t2_f1: "✓ Multi-stage wet sanding to remove oxidation",
    t2_f2: "✓ High-clarity machine polishing",
    t2_f3: "✓ UV protection included",
    t2_f4: "✓ Mobile service (1–1.5 hours)",
    tier3_name: "Severe",
    tier3_promo: "20% OFF launch → $119",
    tier3_desc: "Heavy oxidation, rough or peeling surface.",
    t3_f1: "✓ Deep multi-stage sanding for failed clear coat",
    t3_f2: "✓ Multi-step machine compounding & polishing",
    t3_f3: "✓ UV protection included",
    t3_f4: "✓ Mobile service (1.5 hours)",
    calc_title: "Instant price estimator",
    calc_sub:
      "Select quantity, condition, add-ons, and promo for a quick estimate before sending your photo.",
    calc_qty_label: "Headlight quantity",
    qty_pair: "Pair (2 headlights)",
    qty_single: "1 headlight only",
    calc_level_label: "Condition / Tier",
    opt_essential: "Light (mild haze)",
    opt_advanced: "Moderate (visible yellow / haze)",
    opt_premium: "Severe (heavy oxidation / rough surface)",
    calc_extras_label: "Optional add-ons",
    extra_fog: "Fog lights pair (+$40)",
    extra_tail: "Taillights pair (+$40)",
    extra_ceramic: "Ceramic upgrade: longer-lasting UV protection (+$30)",
    calc_promo_label: "Promotion (cannot be combined)",
    promo_opt_20: "Promo 1: First 10 customers (20% OFF pair)",
    promo_opt_vis: "Promo 3: Total Visibility Bundle (headlights + fog -$20)",
    promo_opt_ref: "Promo 2: New friend referral ($20 OFF)",
    promo_opt_none: "No promo discount",
    calc_note:
      "* Promotions are subject to availability and terms; cannot be combined.",
    sum_title: "Estimated summary",
    sum_base: "Base service:",
    sum_extras: "Add-ons:",
    sum_discount: "Promo discount:",
    sum_total: "Estimated total:",
    sum_disclaimer:
      "Rough estimate only. Exact tier and price are confirmed from a photo before booking; if damage is worse in person, we let you know before starting.",
    sum_wa_btn: "Send estimate on WhatsApp",
    promos_title: "Launch promotions",
    promos_sub:
      "Limited launch spots. Promotions cannot be combined with each other.",
    p1_badge: "Promo 1 · Limited spots",
    p1_title: "First 10 customers: 20% OFF",
    p1_high: "Light $71 · Moderate $95 · Severe $119",
    p1_desc:
      "First 10 vehicles within 30 days of launch. In exchange, you agree to a before/after photo and leaving a Google review.",
    p2_badge: "Promo 2 · Referrals",
    p2_title: "Refer a friend: $20 each",
    p2_high: "$20 OFF for your friend · $20 credit for you",
    p2_desc:
      "Valid when referring a new customer (one-time use per friend). Your credit applies to your next service and cannot be combined with Promo 1.",
    p3_badge: "Promo 3 · Bundle",
    p3_title: "Total Visibility Package",
    p3_high: "$20 OFF headlights + fog lights",
    p3_desc:
      "Combine any headlight tier + fog lights pair (+$40) on the same vehicle and same visit for $20 off the combined total.",
    video_label: "Real result video",
    video_caption:
      "Real before & after: mobile sanding, machine polishing, and UV protection.",
    connect_title: "Ready to improve your night driving visibility?",
    connect_desc:
      "Send a photo of your headlights on WhatsApp with your town or ZIP code. We reply the same day with your exact tier and price.",
    ch_1: "⚡ Tier and price confirmed from a photo before booking",
    ch_2: "🚗 Mobile service at your home or work in Greater Boston",
    ch_3: "🛡️ Honest expectations on what polishing can and cannot fix",
    btn_wa: "Direct WhatsApp",
    honesty_title: "Our commitment to honesty",
    honesty_sub:
      "We tell you the truth from your photo before starting any work.",
    h1_title: "Real improvement, no false promises",
    h1_desc:
      'Restoration significantly improves clarity and visibility, but does not make lenses "like new" or fix internal damage, cracks, moisture inside the housing, or deep pitting.',
    h2_title: "Inspection before touching the lens",
    h2_desc:
      "If we spot internal moisture, cracks, or damage that polishing won't fix, we explain it upfront before starting so you decide how to proceed.",
    h3_title: "Realistic UV protection",
    h3_desc:
      "Included UV protection helps delay re-yellowing without unrealistic multi-year guarantees; for extra durability you can add the ceramic upgrade (+$30).",
    h4_title: "No surprise charges",
    h4_desc:
      "We confirm your price by photo before booking. If oxidation is worse in person than in the photo, we let you know before starting and only adjust if you agree.",
    footer_desc:
      "Mobile headlight restoration in Greater Boston. Clarity, visibility, and direct service.",
  },
};

let currentLang = "es";

function getWaUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function applyDirectWhatsAppLinks() {
  const msg = DEFAULT_WA_MESSAGES[currentLang] || DEFAULT_WA_MESSAGES.es;
  document.querySelectorAll("[data-wa-direct]").forEach((el) => {
    el.href = getWaUrl(msg);
  });
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.textContent = lang === "es" ? "EN" : "ES";
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang] && i18n[lang][key]) {
      el.innerHTML = i18n[lang][key];
    }
  });

  applyDirectWhatsAppLinks();
  updateCalculator();
}

function updateCalculator() {
  const qtyInput = document.querySelector('input[name="qty"]:checked');
  const qty = qtyInput ? qtyInput.value : "pair";
  const levelEl = document.getElementById("damageLevel");
  const promoEl = document.getElementById("promoSelect");
  if (!levelEl || !promoEl) return;

  const level = levelEl.value;
  const promo = promoEl.value;

  const extraFogInput = document.getElementById("extraFog");
  const extraTailInput = document.getElementById("extraTail");
  const extraCeramicInput = document.getElementById("extraCeramic");

  // Si elige Paquete Visibilidad Total (faros + antiniebla), asegura antiniebla activo
  if (promo === "visibility20" && extraFogInput && !extraFogInput.checked) {
    extraFogInput.checked = true;
  }

  const extraFog = extraFogInput?.checked ? 40 : 0;
  const extraTail = extraTailInput?.checked ? 40 : 0;
  const extraCeramic = extraCeramicInput?.checked ? 30 : 0;

  const basePrice = PRICING[qty][level];
  const extrasTotal = extraFog + extraTail + extraCeramic;

  // Reglas de promociones oficiales (no combinables)
  let discount = 0;
  if (promo === "launch20" && qty === "pair") {
    // 20% OFF: $89 -> $71 (-$18), $119 -> $95 (-$24), $149 -> $119 (-$30)
    discount = Math.round(basePrice * 0.2);
  } else if (promo === "visibility20" && extraFog > 0) {
    // Paquete Visibilidad Total: faros + antiniebla con $20 OFF sobre el total
    discount = 20;
  } else if (promo === "referral20") {
    // Refiere a un amigo: $20 de descuento en primer servicio del amigo
    discount = 20;
  }

  const rawTotal = basePrice + extrasTotal - discount;
  const finalTotal = Math.max(0, rawTotal);

  document.getElementById("sumBase").textContent = `$${basePrice}`;
  document.getElementById("sumExtras").textContent = `$${extrasTotal}`;
  document.getElementById("sumDiscount").textContent =
    discount > 0 ? `-$${discount}` : "$0";
  document.getElementById("sumTotal").textContent = `$${finalTotal}`;

  const tierLabels = {
    es: { essential: "Ligero", advanced: "Moderado", premium: "Severo" },
    en: { essential: "Light", advanced: "Moderate", premium: "Severe" },
  };

  const extrasNames = [];
  if (extraFog)
    extrasNames.push(currentLang === "es" ? "Antiniebla" : "Fog lights");
  if (extraTail)
    extrasNames.push(currentLang === "es" ? "Traseras" : "Taillights");
  if (extraCeramic)
    extrasNames.push(
      currentLang === "es" ? "Mejora cerámica" : "Ceramic upgrade",
    );

  const qtyText =
    qty === "pair"
      ? currentLang === "es"
        ? "Par (2 faros)"
        : "Pair (2 headlights)"
      : currentLang === "es"
        ? "1 solo faro"
        : "1 headlight";

  const baseGreeting =
    DEFAULT_WA_MESSAGES[currentLang] || DEFAULT_WA_MESSAGES.es;

  const msg =
    currentLang === "es"
      ? `${baseGreeting}\n\n• Cantidad: ${qtyText}\n• Nivel: ${tierLabels.es[level]}\n• Extras: ${extrasNames.length ? extrasNames.join(", ") : "Ninguno"}\n• Estimado: $${finalTotal}`
      : `${baseGreeting}\n\n• Quantity: ${qtyText}\n• Tier: ${tierLabels.en[level]}\n• Add-ons: ${extrasNames.length ? extrasNames.join(", ") : "None"}\n• Estimate: $${finalTotal}`;

  const waQuoteBtn = document.getElementById("waQuoteBtn");
  if (waQuoteBtn) {
    waQuoteBtn.href = getWaUrl(msg);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  applyDirectWhatsAppLinks();

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "es" ? "en" : "es");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  document.querySelectorAll("[data-plan-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-plan-select");
      const levelSelect = document.getElementById("damageLevel");
      if (plan && levelSelect) {
        levelSelect.value = plan;
        updateCalculator();
      }
    });
  });

  document
    .querySelectorAll(
      'input[name="qty"], #damageLevel, #extraFog, #extraTail, #extraCeramic, #promoSelect',
    )
    .forEach((input) => {
      input.addEventListener("change", updateCalculator);
    });

  updateCalculator();
});

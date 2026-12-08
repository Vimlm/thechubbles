/* THE CHUBBLES — landing page behavior */

// ---------------------------------------------------------------------------
// CONFIG
// Where form submissions are sent (JSON via POST). Leave empty while the page
// is standalone: forms validate and show a success message, but NOTHING is
// stored. Plug in any endpoint later (Formspree, a Vercel function, a CRM...).
// Each payload carries { form: "newsletter" | "notify" | "wholesale", ...fields }.
const FORM_ENDPOINT = "";

// Coming Soon phase: purchases are disabled until this is true.
const STORE_OPEN = false;
// ---------------------------------------------------------------------------

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Year in footer
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Toast
const toastEl = $(".toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toastEl.hidden = true), 3200);
}

// Mobile menu
const menuBtn = $(".menu-btn");
const nav = $("#nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
$$("a", nav).forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Cart (placeholder until the store opens)
$("[data-cart]").addEventListener("click", () => {
  if (!STORE_OPEN) toast("Our shop opens soon! Join the waitlist below.");
});

// Links not ready yet (policies, socials)
$$("[data-soon]").forEach((a) =>
  a.addEventListener("click", (e) => {
    e.preventDefault();
    toast("Coming soon!");
  })
);

// Notify-me modal
const modal = $("#notify-modal");
$$("[data-notify]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const name = btn.dataset.notify;
    $("[data-notify-name]", modal).textContent = name;
    $('input[name="product"]', modal).value = name;
    resetForm($("form[data-form]", modal));
    modal.showModal();
    $('input[type="email"]', modal).focus();
  })
);
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close(); // click on backdrop
});

// Wholesale form reveal
const openWholesale = $("[data-open-wholesale]");
const wholesaleForm = $("#wholesale-form");
openWholesale?.addEventListener("click", () => {
  wholesaleForm.hidden = false;
  openWholesale.setAttribute("aria-expanded", "true");
  wholesaleForm.scrollIntoView({ behavior: "smooth", block: "center" });
  setTimeout(() => $("input", wholesaleForm).focus({ preventScroll: true }), 400);
});

// Forms
function resetForm(form) {
  form.reset();
  const status = $(".form-status", form);
  status.textContent = "";
  status.className = "form-status";
  $$("[aria-invalid]", form).forEach((el) => el.removeAttribute("aria-invalid"));
}

function setStatus(form, ok, msg) {
  const status = $(".form-status", form);
  status.textContent = msg;
  status.className = "form-status " + (ok ? "ok" : "err");
}

const successMsg = {
  newsletter: "You're on the list! Welcome to the Chubbles Family.",
  notify: "Got it! We'll email you as soon as it launches.",
  wholesale: "Thank you! Our team will contact you shortly.",
};

$$("form[data-form]").forEach((form) =>
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = $$("input, select, textarea", form).filter((f) => f.type !== "hidden" && !f.classList.contains("hp"));
    let firstInvalid = null;
    fields.forEach((f) => {
      const valid = f.checkValidity();
      if (valid) f.removeAttribute("aria-invalid");
      else f.setAttribute("aria-invalid", "true");
      if (!valid && !firstInvalid) firstInvalid = f;
    });
    if (firstInvalid) {
      setStatus(form, false, "Please fill in the highlighted fields.");
      firstInvalid.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    if (data.company_website) return; // honeypot: bot
    delete data.company_website;
    const payload = { form: form.dataset.form, page: location.href, ...data };

    const btn = $('button[type="submit"]', form);
    btn.disabled = true;
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
      } else {
        console.info("[THE CHUBBLES] FORM_ENDPOINT not set; submission not stored:", payload);
      }
      form.reset();
      setStatus(form, true, successMsg[form.dataset.form]);
    } catch (err) {
      setStatus(form, false, "Something went wrong. Please try again.");
    } finally {
      btn.disabled = false;
    }
  })
);

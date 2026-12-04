const policyLanguage = document.getElementById("policy-language");
const policyCopies = document.querySelectorAll(".policy-copy");
const policies = new Map(Array.from(policyCopies, (policy) => [
  policy.id.replace(/^policy-/, ""),
  policy,
]));

function showPolicy(language) {
  const selected = policies.has(language) ? language : "en";
  const visiblePolicy = policies.get(selected);
  document.documentElement.lang = policyLanguage.value = selected;
  policyCopies.forEach((policy) => {
    policy.hidden = policy !== visiblePolicy;
  });
  document.title = visiblePolicy.querySelector("h1").textContent + " — BieMTech";
}

let language;
try { language = localStorage.getItem("site_lang") || localStorage.getItem("biemtech-lang"); } catch (_) {}
const hashLanguage = location.hash.slice(1);
const browserLanguage = (navigator.language || "en").slice(0, 2).toLowerCase();
showPolicy(policies.has(hashLanguage) ? hashLanguage : language || browserLanguage);
policyLanguage.addEventListener("change", () => showPolicy(policyLanguage.value));

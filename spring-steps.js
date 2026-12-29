Object.assign(I18N.en, {
  spring_steps_gameplay: "Gameplay",
  spring_steps_concept: "Concept artwork",
  spring_steps_jump: "Time your jumps",
  spring_steps_jump_text: "Cross gaps and land on platforms. Hold the jump longer to reach higher platforms.",
  spring_steps_coins: "Collect coins",
  spring_steps_coins_text: "Pick up coins as you move through the level and watch the counter go up.",
  spring_steps_touch: "Play with touch controls",
  spring_steps_touch_text: "Hold the left or right side of the screen to move. Touch the center to jump.",
  spring_steps_capture: "Gameplay capture from the desktop prototype",
  spring_steps_platform: "Platform",
  spring_steps_build: "Current build",
  spring_steps_package: "Package name"
});

Object.assign(I18N.az, {
  spring_steps_gameplay: "Oynanış",
  spring_steps_concept: "Konsept illüstrasiyası",
  spring_steps_jump: "Vaxtında tullan",
  spring_steps_jump_text: "Boşluqları aş və platformalara en. Daha hündürə qalxmaq üçün ekranın ortasına bir az uzun bas.",
  spring_steps_coins: "Sikkələri topla",
  spring_steps_coins_text: "Səviyyədə irəlilədikcə sikkələri götür və sayğacda nəticəni gör.",
  spring_steps_touch: "Toxunaraq idarə et",
  spring_steps_touch_text: "Hərəkət etmək üçün ekranın sol və ya sağ tərəfinə basıb saxla. Tullanmaq üçün ortaya toxun.",
  spring_steps_capture: "Kompüter prototipindən oyun görüntüsü",
  spring_steps_platform: "Platforma",
  spring_steps_build: "Hazırkı versiya",
  spring_steps_package: "Paket adı"
});

const springStepsLanguage = document.getElementById("lang-select");
applyLang(document.documentElement.lang === "az" ? "az" : "en");
springStepsLanguage.addEventListener("change", () => setLang(springStepsLanguage.value));

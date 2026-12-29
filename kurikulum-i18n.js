/* The app and its privacy page share the site's saved EN/AZ preference. */
(() => {
  const copy = {
    en: {
      about: "About", apps: "Apps", privacy: "Privacy", policy: "Privacy Policy", home: "Home",
      status: "● In Development", tagline: "Prepare with purpose. Teach with confidence.",
      description: "Prepare for the curriculum, methodology, and pedagogy sections of MİQ and teacher certification exams. Practise by topic, read explanations with source references, take timed tests, and follow your progress in your account.",
      updates: "Contact us for updates →",
      independent: "An independent preparation tool by BieMTech. It is not affiliated with an official examination body. Practice sets cover the curriculum component and do not represent the complete official exam.",
      subjects: "Curriculum · Methodology · Pedagogy", exams: "MİQ & Teacher Certification",
      strip1: "Topic-based practice", strip2: "Timed tests", strip3: "Explanations and sources", strip4: "Personal progress",
      features: "Features", featuresTitle: "Build a steady preparation habit",
      f1Title: "Practise by topic", f1Body: "Choose topics across five sections. Get an explanation and a source reference after each practice answer.",
      f2Title: "Test your preparation", f2Body: "Take timed topic and general tests, plus dedicated MİQ and certification preparation sets. Review your results by topic.",
      f3Title: "Learn from mistakes", f3Body: "Revisit incorrect answers, save useful questions, and browse the question library with explanations.",
      f4Title: "See your progress", f4Body: "Track daily goals, study streaks, accuracy, and test history. Adjust the theme and text size for comfortable reading.",
      developer: "Developer", platform: "Platforms", platformValue: "Web / PWA, Android and iOS in development",
      language: "App language", account: "Account", accountValue: "Required to save progress", contact: "Contact",
      deletion: "Account deletion", back: "← All privacy policies", appPage: "Kurikulum Dəftəri app page",
      meta: "Effective date: December 29, 2026 · Developer: BieMTech · App ID: com.biemtech.kurikulum",
      summary: "The offline Android app keeps your account and study progress on your device. The web version stores its account and progress on BieMTech's server. Android versions with advertising use Google AdMob. When paid subscriptions are available in Android, Google Play processes payments.",
      deletionTitle: "Delete your account and data",
      deletionSteps: "In the Android app or the web version, open Profil → Hesabı sil, enter your current password, and confirm with Həmişəlik sil. This removes the account and its associated study records for that version.",
      deletionEmail: "To request deletion of a web account or support records we hold, email info@biemtech.com from the address you used for the account or correspondence with the subject “Kurikulum Dəftəri — account deletion”. We may verify ownership. Keep your password private.",
      deletionAction: "Request account deletion by email →",
      deletionData: "You can remove the offline Android account and data without opening the app by clearing Kurikulum Dəftəri's storage in Android settings or uninstalling it. This clears the app's local installation. To delete a web account, use the web profile or email steps above. Contact us for help with deletion. Manage or cancel Google Play subscriptions separately in Google Play."
    },
    az: {
      about: "Haqqımızda", apps: "Tətbiqlər", privacy: "Məxfilik", policy: "Məxfilik siyasəti", home: "Ana səhifə",
      status: "● Hazırlanır", tagline: "Məqsədli hazırlaş. İnamla dərs keç.",
      description: "MİQ və müəllimlərin sertifikasiya imtahanlarının kurikulum, metodika və pedaqogika hissəsinə hazırlaşın. Mövzular üzrə məşq edin, mənbəli izahları oxuyun, vaxtlı sınaqlardan keçin və irəliləyişinizi hesabınızda izləyin.",
      updates: "Yeniliklər üçün bizə yazın →",
      independent: "BieMTech-in müstəqil hazırlıq tətbiqidir. Rəsmi imtahan qurumu ilə əlaqəli deyil. Hazırlıq dəstləri kurikulum hissəsini əhatə edir və tam rəsmi imtahanı təmsil etmir.",
      subjects: "Kurikulum · Metodika · Pedaqogika", exams: "MİQ və Sertifikasiya",
      strip1: "Mövzular üzrə məşq", strip2: "Vaxtlı sınaqlar", strip3: "İzahlar və mənbələr", strip4: "Fərdi irəliləyiş",
      features: "İmkanlar", featuresTitle: "Hazırlığı gündəlik vərdişə çevirin",
      f1Title: "Mövzular üzrə məşq", f1Body: "Beş bölmə daxilində mövzuları seçin. Hər məşq cavabından sonra izahı və mənbəyə istinadı oxuyun.",
      f2Title: "Biliklərinizi yoxlayın", f2Body: "Mövzu və ümumi sınaqlardan, ayrıca MİQ və sertifikasiya hazırlıq dəstlərindən vaxtla keçin. Nəticələri mövzular üzrə təhlil edin.",
      f3Title: "Səhvlərdən öyrənin", f3Body: "Səhv cavabları yenidən işləyin, faydalı sualları seçilmişlərə əlavə edin və izahlı sual kitabçasını nəzərdən keçirin.",
      f4Title: "İrəliləyişinizi görün", f4Body: "Gündəlik hədəfi, ardıcıl hazırlıq günlərini, dəqiqliyi və sınaq tarixçəsini izləyin. Rahat oxumaq üçün temanı və yazı ölçüsünü dəyişin.",
      developer: "Tərtibatçı", platform: "Platformalar", platformValue: "Veb / PWA, Android və iOS hazırlanır",
      language: "Tətbiqin dili", account: "Hesab", accountValue: "İrəliləyişi saxlamaq üçün tələb olunur", contact: "Əlaqə",
      deletion: "Hesabın silinməsi", back: "← Bütün məxfilik siyasətləri", appPage: "Kurikulum Dəftəri tətbiq səhifəsi",
      meta: "Qüvvəyə minmə tarixi: 29 dekabr 2026 · Tərtibatçı: BieMTech · Tətbiq ID-si: com.biemtech.kurikulum",
      summary: "Serversiz Android tətbiqi hesabınızı və hazırlıq irəliləyişinizi cihazınızda saxlayır. Veb versiyanın hesabı və irəliləyişi BieMTech serverində saxlanılır. Reklam dəstəyi olan Android versiyaları Google AdMob-dan istifadə edir. Android-də ödənişli abunəlik əlçatan olduqda ödənişi Google Play emal edir.",
      deletionTitle: "Hesabınızı və məlumatlarınızı silin",
      deletionSteps: "Android tətbiqində və ya veb versiyada Profil → Hesabı sil bölməsini açın, cari şifrənizi daxil edin və Həmişəlik sil düyməsi ilə təsdiqləyin. Bu əməliyyat həmin versiyadakı hesabı və onunla əlaqəli hazırlıq qeydlərini silir.",
      deletionEmail: "Veb hesabınızın və ya bizdə olan dəstək qeydlərinin silinməsi üçün hesabda və ya yazışmada istifadə etdiyiniz e-poçt ünvanından info@biemtech.com ünvanına “Kurikulum Dəftəri — hesabın silinməsi” mövzusu ilə yazın. Hesabın sizə məxsusluğunu yoxlaya bilərik. Şifrənizi məxfi saxlayın.",
      deletionAction: "E-poçtla hesabın silinməsini istəyin →",
      deletionData: "Serversiz Android hesabını və onun məlumatlarını tətbiqi açmadan da silə bilərsiniz. Bunun üçün Android ayarlarında Kurikulum Dəftərinin yaddaşını təmizləyin və ya tətbiqi silin. Bu əməliyyat cihazdakı quraşdırmanın məlumatlarını təmizləyir. Veb hesabını silmək üçün yuxarıdakı veb profil və ya e-poçt addımlarından istifadə edin. Silinmə ilə bağlı kömək üçün bizə yazın. Google Play abunəliyini ayrıca Google Play-də idarə edə və ya ləğv edə bilərsiniz."
    }
  };
  const select = document.getElementById("lang-select");
  function render(lang, persist = false) {
    const chosen = lang === "az" ? "az" : "en";
    document.documentElement.lang = chosen;
    select.value = chosen;
    document.querySelectorAll("[data-kd]").forEach(element => {
      const value = copy[chosen][element.dataset.kd];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll("[data-policy-lang]").forEach(element => {
      element.hidden = element.dataset.policyLang !== chosen;
    });
    const emailLink = document.getElementById("deletion-email");
    if (emailLink) {
      const subject = chosen === "az" ? "Kurikulum Dəftəri — hesabın silinməsi" : "Kurikulum Dəftəri — account deletion";
      emailLink.href = "mailto:info@biemtech.com?subject=" + encodeURIComponent(subject);
    }
    if (persist) { try { localStorage.setItem("site_lang", chosen); } catch (_) {} }
  }
  let saved = "en";
  try { saved = localStorage.getItem("site_lang") || "en"; } catch (_) {}
  render(saved);
  select.addEventListener("change", event => render(event.target.value, true));
})();

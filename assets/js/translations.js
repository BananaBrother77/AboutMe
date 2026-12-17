import { isTypingTarget } from "./settings.js";

const translations = {
  en: {
    nav_information: "Information",
    nav_home: "Home",
    nav_projects: "Projects",
    nav_gaming: "Gaming",
    nav_feedback: "Feedback",
    nav_settings: "Settings",
    profile_desc:
      "I'm a casual dev who loves spending time with funny people that share the same interests. I still enjoy learning new stuff and hanging out as a staff member at MCSH.",
    badge_learning: "Learning Fullstack",
    badge_partner: "Official Partner",
    stats_years: "Months of Coding",
    stats_projects: "Projects",
    stats_servers: "Servers Managed",
    stats_community: "Community Members",
    social_title: "Get in Touch",
    social_subtitle:
      "Have a question or want to collaborate? Feel free to reach out!",
    social_email: "Email",
    social_discord: "Join Discord",
    social_github: "GitHub",
    friends_title: "Friends & Community",
    david_subscribe: "Subscribe to David22_Kaiser",
    david_youtube: "YouTube",
    friend_label_languages: "Languages",
    friend_label_name: "Name",
    friend_label_role: "Role",
    friend_label_focus: "Focus",
    friend_label_status: "Status",
    btn_github: "GitHub",
    mcsh_title: "MCServerHost",
    maxim_website: "Website",
    villana_focus: "Writing, Social, Divination",
    villana_status: "Gaming",
    david_role: "YouTuber",
    david_focus: "Watching YouTube",
    david_status: "YouTubing",
    maxim_focus: "Drinking Coffee",
    maxim_status: "Meow",
    eanukes_role: "Nuke",
    eanukes_focus: "Nuking",
    eanukes_status: "Nuking you",
    projects_title: "Projects",
    projects_intro: "Here are some of the projects I've been working on.",

    project_mcserverstatus_desc:
      'A Minecraft server status viewer that displays the live status of any server: online players, version, MOTD, and <a href="https://mcserverhost.com/" target="_blank" rel="noopener noreferrer">MCServerHost</a> node status.',
    project_view: "View Project",
    project_bananadashboard_desc:
      "A desktop system dashboard built with Tauri. Think of it like a server dashboard (Pterodactyl, Cockpit) but for your local machine.",
    games_title: "Favorite Games",
    game_minecraft_desc:
      "Surviving in endless worlds, building complex Redstone machines, and connecting with the community on servers",
    game_portal_desc:
      "Challenging logic puzzles and a unique story, all in the name of science",
    game_hollow_desc:
      "Exploring a vast, ruined kingdom, mastering challenging combat, and uncovering a deep, atmospheric story",
    game_celeste_desc:
      "Challenging precision platforming and a beautiful, heartfelt story about self-discovery, all while climbing a mystical mountain.",
    game_zelda_desc:
      "Exploring vast kingdoms, solving intricate dungeons, and wielding the Triforce to protect the realm from ancient darkness across generations",
    game_hades_desc:
      "Battle out of hell, master godly powers, and experience a gripping story in this fast-paced rogue-like",
    mcsh_desc:
      "I'm on the staff team at MCServerHost (MCSH), a Minecraft server hosting community I've really enjoyed being part of. Feel free to check it out if you're curious.",
    mcsh_stat_accounts: "Total Accounts",
    mcsh_stat_active: "Active Servers",
    mcsh_stat_players: "Total Players",
    mcsh_stat_servers: "Total Servers",
    mcsh_stat_created: "Servers Created",
    btn_discord: "Discord",
    btn_trustpilot: "Trustpilot",
    footer_made: "Made with",
    footer_and: "and",
    footer_code: "code",
    footer_rights: "All rights reserved.",
    settings_title: "Settings",
    settings_theme_title: "Theme",
    settings_lang_title: "Language",
    settings_privacy_title: "Privacy",
    settings_radius: "Border Radius",
    settings_radius_desc: "Adjust the roundness of panels, buttons and cards.",
    settings_radius_default: "Default",
    settings_sync_theme: "Sync theme across sites",
    settings_sync_theme_hint:
      "When enabled, your theme preference is shared across all BananaBrother77 websites via a cookie.",
    theme_purple: "Purple",
    theme_green: "Green",
    theme_red: "Red",
    theme_yellow: "Yellow",
    theme_blue: "Blue",
    theme_pink: "Pink",
    lang_name: "English",
    language_switch_target: "German",
    "404_subtitle":
      "Where are you trying to go? What are you looking for? I, of course, don't know that, but I know that you won't find it here.",
    "404_btn_home": "Go Home",
    "404_btn_reload": "Reload (Won't help)",
    "404_protip": "Pro Tip: I don't know, what did you expect?",
    e404_heading: "| Page Not Found",
    feedback_title: "Feedback",
    feedback_desc: "Help me improve the site. All feedback is appreciated!",
    feedback_category: "Category",
    feedback_rating: "Rating",
    feedback_text_label: "Your feedback",
    feedback_contact_label: "Contact",
    feedback_submit: "Send Feedback",
    feedback_success_title: "Thank you!",
    feedback_success_text: "I read every submission and use it to improve.",
    cat_general: "General",
    cat_bug: "Bug Report",
    cat_mcserverstatus: "MCServerStatus",
    cat_bananadashboard: "BananaDashboard",
    cat_other: "Other",
    social_linktree: "Linktree",
    feedback_bullet_read: "Every submission is read and considered",
    feedback_bullet_shape: "Your input shapes what I build next",
    feedback_bullet_anon: "Anonymous unless you choose to share contact",
    feedback_placeholder_text: "What's on your mind?",
    feedback_placeholder_contact: "e.g. Discord username, email",
    footer_terms: "Terms",
    footer_privacy: "Privacy",
  },
  de: {
    nav_information: "Informationen",
    nav_home: "Startseite",
    nav_projects: "Projekte",
    nav_gaming: "Gaming",
    nav_feedback: "Feedback",
    nav_settings: "Einstellungen",
    profile_desc:
      "Ich bin ein entspannter Entwickler, der gerne Zeit mit lustigen Leuten verbringt, die die gleichen Interessen teilen. Ich lerne immer noch gerne Neues und verbringe meine Zeit als Teammitglied bei MCSH.",
    badge_learning: "Lerne Fullstack",
    badge_partner: "Offizieller Partner",
    stats_years: "Monate am Coden",
    stats_projects: "Projekte",
    stats_servers: "Server verwaltet",
    stats_community: "Community-Mitglieder",
    social_title: "Kontakt",
    social_subtitle:
      "Du hast eine Frage oder willst zusammenarbeiten? Melde dich gerne!",
    social_email: "E-Mail",
    social_discord: "Discord beitreten",
    social_github: "GitHub",
    friends_title: "Freunde & Community",
    david_subscribe: "Abonniere David22_Kaiser",
    david_youtube: "YouTube",
    friend_label_languages: "Sprachen",
    friend_label_name: "Name",
    friend_label_role: "Rolle",
    friend_label_focus: "Fokus",
    friend_label_status: "Status",
    btn_github: "GitHub",
    mcsh_title: "MCServerHost",
    maxim_website: "Webseite",
    villana_focus: "Schreiben, Soziales, Wahrsagerei",
    villana_status: "Zocken",
    david_role: "YouTuber",
    david_focus: "YouTube schauen",
    david_status: "YouTuben",
    maxim_focus: "Kaffee trinken",
    maxim_status: "Miau",
    eanukes_role: "Nuke",
    eanukes_focus: "Nuking",
    eanukes_status: "Nuking you",
    projects_title: "Projekte",
    projects_intro: "Hier sind einige Projekte, an denen ich gearbeitet habe.",

    project_mcserverstatus_desc:
      'Ein Minecraft-Server-Status-Viewer, der den Live-Status jedes Servers anzeigt: Online-Spieler, Version, MOTD und <a href="https://mcserverhost.com/" target="_blank" rel="noopener noreferrer">MCServerHost</a>-Knotenstatus.',
    project_view: "Projekt anzeigen",
    project_bananadashboard_desc:
      "Ein Desktop-System-Dashboard, gebaut mit Tauri. Stell es dir wie ein Server-Dashboard (Pterodactyl, Cockpit) vor, aber für deinen lokalen Rechner.",
    games_title: "Lieblingsspiele",
    game_minecraft_desc:
      "Überleben in unendlichen Welten, Bauen komplexer Redstone-Maschinen und Austausch mit der Community.",
    game_portal_desc:
      "Herausfordernde Logikrätsel und eine einzigartige Geschichte, ganz im Namen der Wissenschaft.",
    game_hollow_desc:
      "Erkunde ein riesiges, verfallenes Königreich, meistere herausfordernde Kämpfe und enthülle eine tiefgründige, atmosphärische Geschichte.",
    game_hades_desc:
      "Kämpfe dich aus der Hölle, meistere göttliche Kräfte und erlebe eine fesselnde Geschichte in diesem rasanten Rogue-like.",
    game_zelda_desc:
      "Das Erkunden gewaltiger Königreiche, das Lösen kniffliger Dungeons und das Führen des Triforce, um das Reich über Generationen hinweg vor uralter Dunkelheit zu schützen",
    game_celeste_desc:
      "Anspruchsvolles Präzisions-Platforming und eine wunderschöne, herzerwärmende Geschichte über Selbstfindung, und das alles beim Erklimmen eines mystischen Berges.",
    mcsh_desc:
      "Ich bin im Team von MCServerHost (MCSH) aktiv, einer Minecraft-Server-Hosting-Community, in der ich mich sehr wohlfühle. Schau gerne vorbei, wenn du neugierig bist.",
    mcsh_stat_accounts: "Konten insgesamt",
    mcsh_stat_active: "Aktive Server",
    mcsh_stat_players: "Spieler insgesamt",
    mcsh_stat_servers: "Server insgesamt",
    mcsh_stat_created: "Server erstellt",
    btn_discord: "Discord",
    btn_trustpilot: "Trustpilot",
    footer_made: "Gemacht mit",
    footer_and: "und",
    footer_code: "Code",
    footer_rights: "Alle Rechte vorbehalten.",
    settings_title: "Einstellungen",
    settings_theme_title: "Erscheinungsbild",
    settings_lang_title: "Sprache",
    settings_privacy_title: "Datenschutz",
    settings_radius: "Randradius",
    settings_radius_desc:
      "Passe die Rundung von Panels, Buttons und Karten an.",
    settings_radius_default: "Standard",
    settings_sync_theme: "Theme seitenübergreifend synchronisieren",
    settings_sync_theme_hint:
      "Wenn aktiviert, wird deine Theme-Auswahl auf allen BananaBrother77-Webseiten per Cookie geteilt.",
    theme_purple: "Lila",
    theme_green: "Grün",
    theme_red: "Rot",
    theme_yellow: "Gelb",
    theme_blue: "Blau",
    theme_pink: "Rosa",
    lang_name: "Deutsch",
    language_switch_target: "English",
    "404_subtitle":
      "Wohin versuchst du zu gehen? Was suchst du? Ich weiß das natürlich nicht, aber ich weiß, dass du es hier nicht findest.",
    "404_btn_home": "Zur Startseite",
    "404_btn_reload": "Neu laden (Hilft nicht)",
    "404_protip": "Pro-Tipp: Keine Ahnung. Was hast du erwartet?",
    e404_heading: "| Seite nicht gefunden",
    feedback_title: "Feedback",
    feedback_desc:
      "Hilf mir, die Seite zu verbessern. Jedes Feedback ist willkommen!",
    feedback_category: "Kategorie",
    feedback_rating: "Bewertung",
    feedback_text_label: "Dein Feedback",
    feedback_contact_label: "Kontakt",
    feedback_submit: "Feedback senden",
    feedback_success_title: "Danke!",
    feedback_success_text:
      "Ich lese jede Einsendung und nutze sie zur Verbesserung.",
    cat_general: "Allgemein",
    cat_bug: "Fehler melden",
    cat_mcserverstatus: "MCServerStatus",
    cat_bananadashboard: "BananaDashboard",
    cat_other: "Sonstiges",
    social_linktree: "Linktree",
    feedback_bullet_read: "Jede Einsendung wird gelesen und berücksichtigt",
    feedback_bullet_shape: "Dein Input formt, was ich als Nächstes baue",
    feedback_bullet_anon: "Anonym, es sei denn, du teilst deine Kontaktdaten",
    feedback_placeholder_text: "Was liegt dir auf dem Herzen?",
    feedback_placeholder_contact: "z.B. Discord-Name, E-Mail",
    footer_terms: "AGB",
    footer_privacy: "Datenschutz",
  },
};

const savedLang = localStorage.getItem("language");
export let currentLang =
  savedLang || (document.documentElement.lang === "de" ? "de" : "en");

document.documentElement.lang = currentLang;

export function getTranslation(key) {
  return translations[currentLang]?.[key] || translations.en?.[key] || "";
}

export function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = getTranslation(key);
    if (value && !el.hasAttribute("data-i18n-placeholder")) {
      el.textContent = value;
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    const value = getTranslation(key);
    if (value) {
      el.innerHTML = value;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const value = getTranslation(key);
    if (value) {
      el.placeholder = value;
    }
  });
}

export function toggleLanguage() {
  currentLang = currentLang === "en" ? "de" : "en";
  localStorage.setItem("language", currentLang);
  document.documentElement.lang = currentLang;
  applyTranslations();
  document.dispatchEvent(
    new CustomEvent("langchange", { detail: currentLang }),
  );
}

applyTranslations();

const langSwitchBtn = document.getElementById("langSwitchBtn");
const settingsModal = document.getElementById("settingsModal");

if (langSwitchBtn) {
  langSwitchBtn.addEventListener("click", toggleLanguage);
}

document.addEventListener("keydown", (e) => {
  if (!settingsModal || isTypingTarget(e.target)) return;
  if (e.key === "l") toggleLanguage();
});

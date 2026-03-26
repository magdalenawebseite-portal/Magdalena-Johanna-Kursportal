/**
 * ============================================================
 * STORYBLOK KURSPORTAL – COMPLETE SETUP SCRIPT
 * ============================================================
 * 
 * Dieses Script legt in Storyblok alles an:
 *   1. Components: material, tutorial, course_info, course_session
 *   2. Folder-Struktur: "Kursportal" mit Unterordner "Sessions"
 *   3. Stories: 1x course_info + 13x course_session (pre-filled)
 * 
 * ANLEITUNG:
 *   1. Öffne https://script.google.com
 *   2. Neues Projekt erstellen
 *   3. Diesen Code einfügen
 *   4. STORYBLOK_TOKEN unten eintragen (Management API Token!)
 *   5. Funktion "main" ausführen
 * ============================================================
 */

// ============================================================
// KONFIGURATION
// ============================================================
const CONFIG = {
  SPACE_ID: "291045863485848",
  TOKEN: "DEIN_MANAGEMENT_API_TOKEN_HIER",
  API_BASE: "https://mapi.storyblok.com/v1",
  RATE_LIMIT_MS: 500,
};

// ============================================================
// API HELPER
// ============================================================

function apiCall(method, endpoint, payload) {
  const url = `${CONFIG.API_BASE}/spaces/${CONFIG.SPACE_ID}${endpoint}`;
  const options = {
    method: method,
    headers: {
      "Authorization": CONFIG.TOKEN,
      "Content-Type": "application/json",
    },
    muteHttpExceptions: true,
  };
  if (payload) {
    options.payload = JSON.stringify(payload);
  }

  const response = UrlFetchApp.fetch(url, options);
  const code = response.getResponseCode();
  const body = response.getContentText();

  if (code >= 400) {
    Logger.log(`❌ ${method} ${endpoint} → ${code}`);
    Logger.log(body);
    throw new Error(`API Error ${code}: ${body.substring(0, 300)}`);
  }

  Utilities.sleep(CONFIG.RATE_LIMIT_MS);

  if (body && body.trim().length > 0) {
    return JSON.parse(body);
  }
  return null;
}

function apiGet(endpoint) { return apiCall("get", endpoint); }
function apiPost(endpoint, payload) { return apiCall("post", endpoint, payload); }
function apiPut(endpoint, payload) { return apiCall("put", endpoint, payload); }
function apiDelete(endpoint) { return apiCall("delete", endpoint); }

function getComponentByName(name) {
  const data = apiGet("/components");
  const components = data.components || [];
  return components.find((c) => c.name === name) || null;
}

function findStoryBySlug(slug) {
  const data = apiGet(`/stories?with_slug=${encodeURIComponent(slug)}`);
  return data.stories?.[0] || null;
}

// ============================================================
// SCHRITT 1: COMPONENTS ANLEGEN
// ============================================================

/**
 * Nested Block: "material"
 */
function createComponentMaterial() {
  const existing = getComponentByName("material");
  if (existing) {
    Logger.log(`✅ Component 'material' existiert bereits (ID: ${existing.id})`);
    return existing.id;
  }

  Logger.log("📦 Erstelle Component: material ...");

  const result = apiPost("/components", {
    component: {
      name: "material",
      display_name: "Kursmaterial",
      is_root: false,
      is_nestable: true,
      schema: {
        name: {
          type: "text",
          display_name: "Dateiname",
          description: "Anzeigename (z.B. 'Slides: Belichtungsdreieck')",
          pos: 0,
          required: true,
        },
        url: {
          type: "text",
          display_name: "Download-URL",
          description: "Link zur Datei (Google Drive, Dropbox, etc.)",
          pos: 1,
          required: true,
        },
        type: {
          type: "option",
          display_name: "Dateityp",
          pos: 2,
          use_uuid: false,
          options: [
            { name: "PDF", value: "pdf" },
            { name: "ZIP-Archiv", value: "zip" },
            { name: "Externer Link", value: "link" },
            { name: "Video", value: "video" },
          ],
          default_value: "pdf",
        },
        size: {
          type: "text",
          display_name: "Dateigröße",
          description: "Optional – z.B. '2.4 MB'",
          pos: 3,
        },
      },
    },
  });

  Logger.log(`✅ Component 'material' erstellt (ID: ${result.component.id})`);
  return result.component.id;
}

/**
 * Nested Block: "tutorial"
 */
function createComponentTutorial() {
  const existing = getComponentByName("tutorial");
  if (existing) {
    Logger.log(`✅ Component 'tutorial' existiert bereits (ID: ${existing.id})`);
    return existing.id;
  }

  Logger.log("📦 Erstelle Component: tutorial ...");

  const result = apiPost("/components", {
    component: {
      name: "tutorial",
      display_name: "Tutorial / Ressource",
      is_root: false,
      is_nestable: true,
      schema: {
        title: {
          type: "text",
          display_name: "Titel",
          description: "z.B. 'Belichtungsdreieck in der Praxis'",
          pos: 0,
          required: true,
        },
        url: {
          type: "text",
          display_name: "URL",
          description: "YouTube-Link, Blog-URL, etc.",
          pos: 1,
          required: true,
        },
        type: {
          type: "text",
          display_name: "Typ",
          description: "z.B. 'YouTube Video', 'Blog-Artikel', 'Adobe Help'",
          pos: 2,
        },
        duration: {
          type: "text",
          display_name: "Dauer",
          description: "z.B. 'ca. 15 Min' oder 'ca. 5 Min Lesezeit'",
          pos: 3,
        },
        language: {
          type: "text",
          display_name: "Sprache",
          description: "z.B. 'Deutsch'",
          pos: 4,
        },
        when_to_use: {
          type: "text",
          display_name: "Wann nutzen?",
          description: "z.B. 'Vor/nach Termin 3' oder 'Selbststudium'",
          pos: 5,
        },
      },
    },
  });

  Logger.log(`✅ Component 'tutorial' erstellt (ID: ${result.component.id})`);
  return result.component.id;
}

/**
 * Singleton: "course_info" – Alle Felder flat, keine Tabs
 */
function createComponentCourseInfo() {
  const existing = getComponentByName("course_info");
  if (existing) {
    Logger.log(`✅ Component 'course_info' existiert bereits (ID: ${existing.id})`);
    return existing.id;
  }

  Logger.log("📦 Erstelle Component: course_info ...");

  const result = apiPost("/components", {
    component: {
      name: "course_info",
      display_name: "Kurs-Informationen",
      is_root: true,
      is_nestable: false,
      schema: {
        title: {
          type: "text",
          display_name: "Kurstitel",
          description: "z.B. 'Digitale Fotografie'",
          pos: 0,
          required: true,
        },
        subtitle: {
          type: "text",
          display_name: "Untertitel",
          description: "z.B. 'Sommersemester 2026'",
          pos: 1,
        },
        description: {
          type: "textarea",
          display_name: "Kursbeschreibung",
          pos: 2,
        },
        semester: {
          type: "text",
          display_name: "Semester",
          description: "z.B. 'SoSe 2026'",
          pos: 3,
        },
        schedule: {
          type: "text",
          display_name: "Zeitplan",
          description: "z.B. 'Montags, 09:55 – 13:05 Uhr'",
          pos: 4,
        },
        room: {
          type: "text",
          display_name: "Raum",
          description: "z.B. 'K115'",
          pos: 5,
        },
        credits: {
          type: "text",
          display_name: "ECTS Credits",
          description: "z.B. '5 ECTS'",
          pos: 6,
        },
        instructor_name: {
          type: "text",
          display_name: "Dozent – Name",
          pos: 7,
          required: true,
        },
        instructor_title: {
          type: "text",
          display_name: "Dozent – Titel / Rolle",
          pos: 8,
        },
        instructor_image: {
          type: "text",
          display_name: "Dozent – Bild URL",
          pos: 9,
        },
        instructor_bio: {
          type: "textarea",
          display_name: "Dozent – Kurzbiografie",
          pos: 10,
        },
        hero_image: {
          type: "text",
          display_name: "Hero-Bild URL",
          pos: 11,
        },
        highlights: {
          type: "textarea",
          display_name: "Kurs-Highlights",
          description: "Ein Highlight pro Zeile",
          pos: 12,
        },
        hero_badge_text: {
          type: "text",
          display_name: "Hero Badge-Text",
          pos: 13,
        },
        cta_primary_text: {
          type: "text",
          display_name: "Primärer Button-Text",
          description: "Standard: 'Zum Kursplan'",
          pos: 14,
        },
        cta_secondary_text: {
          type: "text",
          display_name: "Sekundärer Button-Text",
          description: "Standard: 'Aktuelle Session'",
          pos: 15,
        },
        announcement: {
          type: "textarea",
          display_name: "Ankündigung",
          description: "Leer lassen = kein Banner",
          pos: 16,
        },
        announcement_type: {
          type: "option",
          display_name: "Ankündigungs-Typ",
          pos: 17,
          use_uuid: false,
          options: [
            { name: "Info (blau)", value: "info" },
            { name: "Warnung (gelb)", value: "warning" },
            { name: "Erfolg (grün)", value: "success" },
          ],
          default_value: "info",
        },
        section_title_progress: {
          type: "text",
          display_name: "Section-Titel: Fortschritt",
          pos: 18,
        },
        section_title_instructor: {
          type: "text",
          display_name: "Section-Titel: Dozent",
          pos: 19,
        },
        section_title_highlights: {
          type: "text",
          display_name: "Section-Titel: Highlights",
          pos: 20,
        },
        section_title_next_sessions: {
          type: "text",
          display_name: "Section-Titel: Nächste Sessions",
          pos: 21,
        },
        gallery_folder_id: {
          type: "text",
          display_name: "Galerie – Google Drive Folder ID",
          description: "Folder ID aus der Google Drive URL für die Homepage-Galerie",
          pos: 22,
        },
        gallery_password: {
          type: "text",
          display_name: "Galerie – Passwort",
          description: "Passwort zum Entsperren aller Galerien (Sessions + Homepage)",
          pos: 23,
        },
      },
    },
  });

  Logger.log(`✅ Component 'course_info' erstellt (ID: ${result.component.id})`);
  return result.component.id;
}

/**
 * Collection: "course_session" – Erweitert mit Zeit, Raum, Schwerpunkt, Hausaufgabe, Tutorials
 */
function createComponentCourseSession(materialComponentId, tutorialComponentId) {
  const existing = getComponentByName("course_session");
  if (existing) {
    Logger.log(`✅ Component 'course_session' existiert bereits (ID: ${existing.id})`);
    return existing.id;
  }

  Logger.log("📦 Erstelle Component: course_session ...");

  const result = apiPost("/components", {
    component: {
      name: "course_session",
      display_name: "Kurstermin",
      is_root: true,
      is_nestable: false,
      schema: {
        session_number: {
          type: "number",
          display_name: "Session-Nummer",
          description: "Reihenfolge (1, 2, 3, ...)",
          pos: 0,
          required: true,
        },
        date: {
          type: "text",
          display_name: "Datum",
          description: "TT.MM.JJJJ – WICHTIG für Fortschrittsberechnung!",
          pos: 1,
          required: true,
        },
        time: {
          type: "text",
          display_name: "Uhrzeit",
          description: "z.B. '09:55-13:05'",
          pos: 2,
        },
        room: {
          type: "text",
          display_name: "Raum",
          description: "z.B. 'K115' – kann pro Session variieren",
          pos: 3,
        },
        title: {
          type: "text",
          display_name: "Titel der Session",
          pos: 4,
          required: true,
        },
        schwerpunkt: {
          type: "text",
          display_name: "Schwerpunkt",
          description: "z.B. 'Kamera/Belichtung/Technik'",
          pos: 5,
        },
        description: {
          type: "textarea",
          display_name: "Beschreibung",
          pos: 6,
        },
        topics: {
          type: "textarea",
          display_name: "Themen",
          description: "Ein Thema pro Zeile",
          pos: 7,
        },
        project_submission: {
          type: "text",
          display_name: "Projektabgabe / Meilenstein",
          description: "z.B. 'Start P1 (Sport & Bewegung)' oder 'Abgabe P2 / Start P3'",
          pos: 8,
        },
        homework_number: {
          type: "text",
          display_name: "HA – Nummer",
          description: "z.B. 'HA1', 'HA2'",
          pos: 9,
        },
        homework_title: {
          type: "text",
          display_name: "HA – Titel",
          description: "z.B. 'Formen-Jagd & Kamerakenntnis'",
          pos: 10,
        },
        homework_deadline: {
          type: "text",
          display_name: "HA – Abgabe bis",
          description: "z.B. '29.03.2026, 23:59'",
          pos: 11,
        },
        homework_goal: {
          type: "text",
          display_name: "HA – Ziel",
          description: "Was sollen Studierende lernen?",
          pos: 12,
        },
        homework_description: {
          type: "textarea",
          display_name: "HA – Aufgabe",
          description: "Detaillierte Aufgabenstellung",
          pos: 13,
        },
        homework_format: {
          type: "text",
          display_name: "HA – Abgabeformat",
          description: "z.B. 'ZIP mit 5 JPG + 1 TXT/PDF'",
          pos: 14,
        },
        homework_learning_focus: {
          type: "text",
          display_name: "HA – Lernfokus",
          description: "z.B. 'Sehen lernen, Kamera-Modi testen'",
          pos: 15,
        },
        tutorials: {
          type: "bloks",
          display_name: "Tutorials & Ressourcen",
          description: "YouTube-Videos, Blog-Artikel etc.",
          pos: 16,
          restrict_type: "",
          restrict_components: true,
          component_whitelist: ["tutorial"],
        },
        materials: {
          type: "bloks",
          display_name: "Kursmaterialien",
          description: "Dateien zum Download",
          pos: 17,
          restrict_type: "",
          restrict_components: true,
          component_whitelist: ["material"],
        },
        gallery_folder_id: {
          type: "text",
          display_name: "Galerie – Google Drive Folder ID",
          description: "Folder ID für Bilder dieser Session (aus Google Drive URL)",
          pos: 18,
        },
      },
    },
  });

  Logger.log(`✅ Component 'course_session' erstellt (ID: ${result.component.id})`);
  return result.component.id;
}

// ============================================================
// SCHRITT 2: FOLDER-STRUKTUR
// ============================================================

function createFolders() {
  Logger.log("📁 Erstelle Folder-Struktur ...");

  let kursportal = findStoryBySlug("kursportal");
  if (!kursportal) {
    kursportal = apiPost("/stories", {
      story: {
        name: "Kursportal",
        slug: "kursportal",
        is_folder: true,
        default_root: "course_info",
      },
    });
    Logger.log(`✅ Folder 'Kursportal' erstellt (ID: ${kursportal.story.id})`);
  } else {
    Logger.log(`✅ Folder 'Kursportal' existiert bereits (ID: ${kursportal.id})`);
  }

  let sessions = findStoryBySlug("kursportal/sessions");
  if (!sessions) {
    sessions = apiPost("/stories", {
      story: {
        name: "Sessions",
        slug: "sessions",
        is_folder: true,
        parent_id: kursportal.id,
        default_root: "course_session",
      },
    });
    Logger.log(`✅ Folder 'Sessions' erstellt (ID: ${sessions.story.id})`);
  } else {
    Logger.log(`✅ Folder 'Sessions' existiert bereits (ID: ${sessions.id})`);
  }

  return { kursportalId: kursportal.id, sessionsId: sessions.id };
}

// ============================================================
// SCHRITT 3: STORIES MIT ECHTEN DATEN
// ============================================================

function createCourseInfoStory(kursportalFolderId) {
  Logger.log("📝 Erstelle/Update Story: Kurs-Informationen ...");

  const existing = findStoryBySlug("kursportal/kurs-informationen");
  const payload = {
    story: {
      name: "Kurs-Informationen",
      slug: "kurs-informationen",
      parent_id: kursportalFolderId,
      content: {
        component: "course_info",
        title: "Digitale Fotografie",
        subtitle: "Sommersemester 2026",
        description: "Von den Grundlagen der Kameratechnik bis zur professionellen Bildbearbeitung – dieser Kurs vermittelt euch das Handwerk der digitalen Fotografie. Theorie trifft Praxis: Jede Woche neue Techniken, Hands-on Übungen und kreative Challenges.",
        semester: "SoSe 2026",
        schedule: "Montags, 09:55 – 13:05 Uhr",
        room: "K115",
        credits: "5 ECTS",
        instructor_name: "Mario Schubert",
        instructor_title: "Dozent für Digitale Fotografie",
        instructor_image: "https://ik.imagekit.io/r2yqrg6np/6966a461e78df6320fd2fd1e_20251019_Hundeshooting-3528_(WebRes).jpg?updatedAt=1772998407934",
        instructor_bio: "Professioneller Fotograf mit Schwerpunkt Hochzeits-, Tier- und Porträtfotografie in Tirol und Bayern. Mario verbindet jahrelange Praxiserfahrung mit seiner Leidenschaft für die Lehre.",
        hero_image: "https://images.unsplash.com/photo-1736066330610-c102cab4e942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
        highlights: "13 Präsenztermine mit Theorie & Praxis\n5 Fotoprojekte + Abschlussarbeit mit Prüfung\nWöchentliche Hausaufgaben mit Feedback\nVideo-Tutorials & Lightroom/Photoshop-Labs\nPortfolio-Review & Generalprobe vor der Prüfung",
        hero_badge_text: "SoSe 2026",
        cta_primary_text: "Zum Kursplan",
        cta_secondary_text: "Aktuelle Session",
        announcement: "Willkommen zum Kurs Digitale Fotografie! Der erste Termin ist am 23. März 2026.",
        announcement_type: "info",
        section_title_progress: "Kursfortschritt",
        section_title_instructor: "Dozent",
        section_title_highlights: "Kurs-Highlights",
        section_title_next_sessions: "Nächste Sessions",
        gallery_folder_id: "1234567890abcdef",
        gallery_password: "meinPasswort123",
      },
      publish: 1,
    },
    publish: 1,
  };

  let result;
  if (existing && existing.id) {
    result = apiPut(`/stories/${existing.id}`, payload);
    Logger.log(`✅ Story 'Kurs-Informationen' aktualisiert (ID: ${existing.id})`);
  } else {
    result = apiPost("/stories", payload);
    Logger.log(`✅ Story 'Kurs-Informationen' erstellt (ID: ${result.story.id})`);
  }
  return result.story.id;
}

/**
 * Helper: Tutorial-Block erzeugen
 */
function tut(title, url, type, duration, language, whenToUse) {
  return {
    component: "tutorial",
    title: title,
    url: url,
    type: type,
    duration: duration,
    language: language,
    when_to_use: whenToUse,
    _uid: Utilities.getUuid(),
  };
}

/**
 * Alle 13 Kurstermine
 */
function createSessionStories(sessionsFolderId) {
  Logger.log("📝 Erstelle Session-Stories ...");

  const sessions = [
    {
      slug: "01-kickoff",
      name: "01 – Kick-off, Sehen lernen & Kameragrundlagen",
      content: {
        component: "course_session",
        session_number: 1,
        date: "23.03.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Kick-off, Sehen lernen & Kameragrundlagen",
        schwerpunkt: "Kamera/Grundlagen",
        description: "Willkommen im Kurs! Wir lernen uns kennen, besprechen den Semesterplan und steigen direkt ein: Wie funktioniert eure Kamera? Was bedeuten die Modi, der Sensor, das Objektiv? Danach geht's raus – Sehen lernen durch bewusstes Fotografieren.",
        topics: "Kursübersicht & Organisatorisches\nKameraaufbau & Modi (P/A/S/M)\nSehen lernen: Formen, Linien, Texturen\nErste Hands-on Übung auf dem Campus",
        project_submission: "–",
        homework_number: "HA1",
        homework_title: "Formen-Jagd & Kamerakenntnis",
        homework_deadline: "29.03.2026, 23:59",
        homework_goal: "Kamera ausprobieren, bewusst sehen lernen",
        homework_description: "12 Bilder (4x Linien, 4x Formen, 4x Texturen), 5 beste auswählen + kurze Reflexion",
        homework_format: "ZIP mit 5 JPG + 1 TXT/PDF",
        homework_learning_focus: "Sehen lernen, Kamera-Modi testen",
        tutorials: [
          tut("Fotografie Basics – Folge 4: Das Belichtungsdreieck", "https://www.youtube.com/watch?v=IC8bPtjQFSw", "YouTube Video", "ca. 15 Min", "Deutsch", "Vor/nach Termin 1"),
          tut("10 ERSTE SCHRITTE in LIGHTROOM CLASSIC", "https://www.youtube.com/watch?v=9Tu8lqtqhiA", "YouTube Video + Blog", "ca. 35 Min", "Deutsch", "Selbststudium bis Termin 2"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "02-belichtungsdreieck",
      name: "02 – Technik-Intensiv: Belichtungsdreieck",
      content: {
        component: "course_session",
        session_number: 2,
        date: "30.03.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Technik-Intensiv: Belichtungsdreieck, Fokus, RAW & Import",
        schwerpunkt: "Kamera/Belichtung/Technik",
        description: "Das Herzstück der Fotografie: Blende, Verschlusszeit und ISO im Detail. Dazu Fokus-Systeme, RAW vs. JPEG und der erste Lightroom-Import.",
        topics: "Blende, Verschlusszeit, ISO – das Belichtungsdreieck\nFokus-Systeme: AF-S, AF-C, Spot-AF\nRAW vs. JPEG – warum RAW?\nLightroom: Erster Import & Katalog",
        project_submission: "Start P1 (Sport & Bewegung)",
        homework_number: "HA2",
        homework_title: "Belichtungsdreieck-Experiment",
        homework_deadline: "12.04.2026, 23:59",
        homework_goal: "Zeit, Blende, ISO wirklich verstehen",
        homework_description: "3 Serien je 3 Bilder (Zeit/Blende/ISO variieren) + 3 Action-Bilder",
        homework_format: "ZIP mit 12 JPG + 1 TXT/PDF (Reflexion)",
        homework_learning_focus: "Belichtungsdreieck praktisch anwenden",
        tutorials: [
          tut("Crashkurs für Anfänger | ISO Blende Verschlusszeit", "https://www.youtube.com/watch?v=yMyObFiSSIg", "YouTube Video", "ca. 12 Min", "Deutsch", "Nach Termin 2"),
          tut("Belichtungsdreieck in der Praxis – Tipps am Holstentor", "https://www.youtube.com/watch?v=EWlHH4PPh4Y", "YouTube Video", "ca. 10 Min", "Deutsch", "Nach Termin 2"),
          tut("Der Import - Adobe Lightroom Classic - 2025", "https://www.youtube.com/watch?v=vxLpi-DwDZA", "YouTube Video", "ca. 8 Min", "Deutsch", "Selbststudium bis Termin 3"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "03-portrait-grundlagen",
      name: "03 – Feedback P1 + Portrait-Grundlagen & Licht",
      content: {
        component: "course_session",
        session_number: 3,
        date: "13.04.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Feedback P1 + Portrait-Grundlagen & Licht",
        schwerpunkt: "Gestaltung/Licht/Portrait",
        description: "Wir besprechen eure Sport-Fotos (P1), dann tauchen wir ein in die Portrait-Fotografie: Brennweiten, Posing-Basics, Kommunikation und natürliches Licht für Portraits.",
        topics: "Feedback-Runde: Projekt 1 (Sport & Bewegung)\nPortrait-Brennweiten & Perspektive\nPosing-Basics & Kommunikation\nNatürliches Licht für Portraits nutzen",
        project_submission: "Abgabe P1 / Start P2 (Kreative Portraits)",
        homework_number: "HA3",
        homework_title: "Mini-Portrait-Serie",
        homework_deadline: "19.04.2026, 23:59",
        homework_goal: "Portrait-Basics anwenden",
        homework_description: "3 Portraits einer Person (neutral/Umgebung/kreatives Licht) + Reflexion",
        homework_format: "ZIP mit 3 JPG + 1 TXT/PDF",
        homework_learning_focus: "Portrait-Grundlagen, Licht nutzen",
        tutorials: [
          tut("10 Tipps für gute Portraitfotos – Basics", "https://www.youtube.com/watch?v=_U0j6IQ7W6A", "YouTube Video", "ca. 15 Min", "Deutsch", "Vor/nach Termin 3"),
          tut("Simple PORTRÄT-TRICKS zum direkt anwenden", "https://www.youtube.com/watch?v=SNTqYx3Ioak", "YouTube Video", "ca. 10 Min", "Deutsch", "Nach Termin 3"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "04-licht-farbe",
      name: "04 – Licht & Farbe",
      content: {
        component: "course_session",
        session_number: 4,
        date: "20.04.2026",
        time: "09:55-13:05",
        room: "K113",
        title: "Licht & Farbe – Tageszeiten, Weißabgleich, Farblooks",
        schwerpunkt: "Licht/Farbe/Bildbearbeitung",
        description: "Licht ist das wichtigste Werkzeug. Wir analysieren verschiedene Lichtsituationen über den Tag, verstehen Farbtemperatur und Weißabgleich und erstellen erste konsistente Farblooks in Lightroom.",
        topics: "Lichtqualitäten über den Tag\nFarbtemperatur & Weißabgleich (Kamera + LR)\nGolden Hour, Blue Hour, hartes Mittagslicht\nErste Farblooks in Lightroom",
        project_submission: "–",
        homework_number: "HA4",
        homework_title: "Licht-Tagebuch",
        homework_deadline: "26.04.2026, 23:59",
        homework_goal: "Verschiedene Lichtsituationen erkennen & nutzen",
        homework_description: "6 Fotos in unterschiedlichen Lichtsituationen + Weißabgleich-Reflexion",
        homework_format: "6 JPG + 1 Tabelle/TXT",
        homework_learning_focus: "Lichtqualität, Weißabgleich",
        tutorials: [
          tut("Der Weißabgleich - Lightroom Grundlagen Tutorial", "https://www.youtube.com/watch?v=f3wk630TThQ", "YouTube Video", "ca. 8 Min", "Deutsch", "Vor Termin 4"),
          tut("Weißabgleich mit Lightroom - Lightroom Basics Teil 1", "https://www.pixolum.com/blog/fotografie/weissabgleich-lightroom", "Blog-Artikel", "ca. 5 Min Lesezeit", "Deutsch", "Selbststudium"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "05-streetfotografie",
      name: "05 – Feedback P2 + Einstieg Streetfotografie",
      content: {
        component: "course_session",
        session_number: 5,
        date: "27.04.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Feedback P2 + Einstieg Streetfotografie",
        schwerpunkt: "Gestaltung/Story/Street",
        description: "Wir besprechen eure Portrait-Arbeiten (P2), dann steigen wir ein in die Streetfotografie: Bildaussage, Komposition im urbanen Raum, Ethik und rechtliche Aspekte.",
        topics: "Feedback-Runde: Projekt 2 (Kreative Portraits)\nStreetfotografie: Was macht ein gutes Street-Foto?\nKomposition im urbanen Raum\nEthik & Recht: Fotografieren im öffentlichen Raum",
        project_submission: "Abgabe P2 / Start P3 (Urban Street)",
        homework_number: "HA5",
        homework_title: "Street ohne Gesichter",
        homework_deadline: "03.05.2026, 23:59",
        homework_goal: "Street üben ohne Stress durch Portraitrechte",
        homework_description: "6 Street-Fotos ohne erkennbare Gesichter (Silhouetten, Hände, Schatten)",
        homework_format: "ZIP mit 6 JPG + 1 TXT/PDF",
        homework_learning_focus: "Streetfotografie, Bildaussage",
        tutorials: [
          tut("8 Streetfotografie Tipps für Anfänger & Fortgeschrittene", "https://www.youtube.com/watch?v=9kwSo2NqK58", "YouTube Video", "ca. 12 Min", "Deutsch", "Vor/nach Termin 5"),
          tut("Streetfotografie in Deutschland ohne Angst", "https://www.youtube.com/watch?v=X6Q2m4WJdTE", "YouTube Video", "ca. 10 Min", "Deutsch", "Vor Termin 5"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "06-lightroom-lab",
      name: "06 – Lightroom-Lab I",
      content: {
        component: "course_session",
        session_number: 6,
        date: "04.05.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Lightroom-Lab I – Organisieren, Masken, erste Looks",
        schwerpunkt: "Bildbearbeitung/Workflow",
        description: "Hands-on Lightroom Session: Katalog organisieren, mit Masken arbeiten (Himmel, Gesichter, Objekte selektiv bearbeiten) und einen einheitlichen Look für eine Bilderserie erstellen.",
        topics: "Lightroom: Katalog & Sammlungen organisieren\nMasken: Himmel, Motive, Pinsel\nSerien-Look: Konsistente Bearbeitung\nPresets erstellen & anwenden",
        project_submission: "–",
        homework_number: "HA6",
        homework_title: "Masken & Look",
        homework_deadline: "10.05.2026, 23:59",
        homework_goal: "Masken in Lightroom gezielt einsetzen",
        homework_description: "5 Fotos mit Masken bearbeiten + einheitlichen Look erstellen (Before/After)",
        homework_format: "ZIP mit 10 JPG (Vorher/Nachher)",
        homework_learning_focus: "Lightroom Masken, Serien-Look",
        tutorials: [
          tut("Lightroom Masken – Der ultimative Guide", "https://weblog.datenwerk.at/lightroom-masken-der-ultimative-guide", "Blog-Artikel", "ca. 10 Min Lesezeit", "Deutsch", "Vor/nach Termin 6"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "07-storytelling",
      name: "07 – Feedback P3 + Serien & Storytelling",
      content: {
        component: "course_session",
        session_number: 7,
        date: "11.05.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Feedback P3 + Serien & Storytelling",
        schwerpunkt: "Gestaltung/Story/Serien",
        description: "Wir besprechen eure Street-Fotos (P3), dann geht's um Storytelling: Wie erzählt man Geschichten mit Bildern? Serien planen, Dramaturgie aufbauen und ein Ereignis dokumentarisch festhalten.",
        topics: "Feedback-Runde: Projekt 3 (Urban Street)\nVisuelles Storytelling: Grundlagen\nBildserien: Planung & Dramaturgie\nDokumentarische Fotografie",
        project_submission: "Abgabe P3 / Start P4 (Ereignis-Doku)",
        homework_number: "HA7",
        homework_title: "Ereignis-Skizze",
        homework_deadline: "17.05.2026, 23:59",
        homework_goal: "Dokumentarische Serie vorher planen",
        homework_description: "Storyboard-Sequenz (10-15 Bilder) + 3 Testfotos",
        homework_format: "1 PDF (Storyboard + Testbilder)",
        homework_learning_focus: "Planung, Storytelling",
        tutorials: [],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "08-langzeitbelichtung",
      name: "08 – Langzeitbelichtung & Nachtfotografie",
      content: {
        component: "course_session",
        session_number: 8,
        date: "18.05.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Langzeitbelichtung & kreative Nachtfotografie",
        schwerpunkt: "Kamera/Technik/Kreativ",
        description: "Stativ raus! Wir experimentieren mit langen Belichtungszeiten: Lichtspuren, weiches Wasser, Sternenhimmel und kreative Light-Painting-Effekte.",
        topics: "Langzeitbelichtung: Technik & Einstellungen\nStativ, Fernauslöser, ND-Filter\nLichtspuren, Wasser, Wolken\nLight Painting & kreative Nacht-Experimente",
        project_submission: "Start P5 (Langzeitbelichtung)",
        homework_number: "HA8",
        homework_title: "LZB-Experimente indoor/outdoor",
        homework_deadline: "24.05.2026, 23:59",
        homework_goal: "Erste Erfahrungen mit Langzeitbelichtung",
        homework_description: "3 LZB-Fotos (Lichtspuren/Wasser/Experiment, ≥3s)",
        homework_format: "ZIP mit 3 JPG + TXT (Einstellungen)",
        homework_learning_focus: "Langzeitbelichtung, Stativ-Arbeit",
        tutorials: [
          tut("Langzeitbelichtung - Der ultimative Guide [2026]", "https://www.matthiashaltenhof.de/tutorials/langzeitbelichtung/", "Blog-Artikel", "ca. 12 Min Lesezeit", "Deutsch", "Vor Termin 8"),
          tut("Langzeitbelichtung am Tag: Schritt-für-Schritt Anleitung", "https://www.suitcaseandwanderlust.com/langzeitbelichtung-am-tag/", "Blog-Artikel", "ca. 8 Min Lesezeit", "Deutsch", "Vor Termin 8"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "09-workflow-recht",
      name: "09 – Workflow, Recht, UX & Abschlussarbeit",
      content: {
        component: "course_session",
        session_number: 9,
        date: "01.06.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Workflow, Recht, UX & Start Abschlussarbeit",
        schwerpunkt: "Workflow/Recht/UX",
        description: "Wir definieren euren persönlichen Foto-Workflow, besprechen Urheberrecht und Bildrechte und starten offiziell in die Abschlussarbeit.",
        topics: "Persönlicher Foto-Workflow definieren\nUrheberrecht & Bildrechte in Deutschland\nBackup-Strategien & Katalogpflege\nBriefing: Abschlussarbeit",
        project_submission: "Abgabe P4 / Start Abschlussarbeit",
        homework_number: "HA9",
        homework_title: "Mein Foto-Workflow",
        homework_deadline: "07.06.2026, 23:59",
        homework_goal: "Eigenen Workflow definieren",
        homework_description: "Workflow-Diagramm + Screenshot Katalog + 3 Verbesserungspunkte",
        homework_format: "1 PDF (Diagramm + Screenshot)",
        homework_learning_focus: "Workflow, Organisation, Backup",
        tutorials: [
          tut("Organisation in Lightroom - Fotografie Projekte organisieren", "https://www.annamardo.de/lightroom-organisation/", "Blog-Artikel", "ca. 6 Min Lesezeit", "Deutsch", "Vor/nach Termin 9"),
          tut("Mastering Photography Workflow: Ein umfassender Leitfaden", "https://www.format.com/de/magazine/resources/photography/mastering-photography-workflow-guide/", "Blog-Artikel", "ca. 10 Min Lesezeit", "Deutsch", "Selbststudium"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "10-konzeptwerkstatt",
      name: "10 – Konzeptwerkstatt Abschlussarbeit",
      content: {
        component: "course_session",
        session_number: 10,
        date: "08.06.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Konzeptwerkstatt Abschlussarbeit + freies Shooting",
        schwerpunkt: "Konzept/Story",
        description: "Heute wird's konkret: Ihr stellt eure Themenskizzen vor, bekommt Feedback und verfeinert euer Konzept. Danach freies Shooting für die Abschlussarbeit.",
        topics: "Themenskizzen vorstellen & Feedback\nKonzept verfeinern & Machbarkeit prüfen\nFreies Shooting: Testbilder\nIndividuelle Beratung",
        project_submission: "M1: Themenskizze Abschlussarbeit",
        homework_number: "HA10",
        homework_title: "Konzept-Finishing & Testshots",
        homework_deadline: "14.06.2026, 23:59",
        homework_goal: "Konzept konkret machen",
        homework_description: "1-seitiges Konzept + 4-6 Testfotos Abschlussarbeit",
        homework_format: "1 PDF (Konzept + Bilder)",
        homework_learning_focus: "Konzeptarbeit, Machbarkeit",
        tutorials: [],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "11-retusche-look",
      name: "11 – LR/PS-Vertiefung, Retusche & Look",
      content: {
        component: "course_session",
        session_number: 11,
        date: "15.06.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "LR/PS-Vertiefung, Retusche & konsistenter Look",
        schwerpunkt: "Bildbearbeitung/Technik",
        description: "Fortgeschrittene Bearbeitung: Retusche-Techniken, Schärfen, Rauschreduzierung und wie ihr einen konsistenten Look über eure gesamte Abschluss-Serie hinbekommt.",
        topics: "Retusche in Lightroom & Photoshop\nSchärfen & Rauschreduzierung\nKonsistenter Look für die Serie\nBefore/After Workflow",
        project_submission: "Abgabe P5 / M2: Rohserie (4-6 Bilder)",
        homework_number: "HA11",
        homework_title: "Before/After Abschlussarbeit",
        homework_deadline: "21.06.2026, 23:59",
        homework_goal: "Bearbeitung als kreatives Werkzeug nutzen",
        homework_description: "2 Bilder Before/After + Reflexion Bearbeitungsschritte",
        homework_format: "1 PDF (Vorher/Nachher)",
        homework_learning_focus: "Retusche, Schärfen, Look",
        tutorials: [
          tut("So schärfst du richtig in Adobe Lightroom", "https://www.youtube.com/watch?v=GU0WhDyQ4vg", "YouTube Video", "ca. 8 Min", "Deutsch", "Vor Termin 11"),
          tut("Retuschieren von Fotos in Lightroom Classic", "https://helpx.adobe.com/de/lightroom-classic/help/retouch-photos.html", "Adobe Help", "ca. 5 Min Lesezeit", "Deutsch", "Selbststudium"),
        ],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "12-praesentation-portfolio",
      name: "12 – Präsentation, Portfolio & Generalprobe",
      content: {
        component: "course_session",
        session_number: 12,
        date: "22.06.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Präsentation, Portfolio & Generalprobe",
        schwerpunkt: "Präsentation/Portfolio",
        description: "Generalprobe für die Prüfung! Ihr stellt eure nahezu fertige Serie vor, übt die Präsentation und bekommt letztes Feedback. Dazu Tipps für Portfolio-Aufbau und Bildreihenfolge.",
        topics: "Generalprobe: Serie präsentieren\nFeedback & letzte Korrekturen\nPortfolio-Aufbau & Bildreihenfolge\nPrüfungsvorbereitung: Ablauf & Tipps",
        project_submission: "M3: Nahezu fertige Serie (8-12 Bilder)",
        homework_number: "HA12",
        homework_title: "Prüfungs-Skript & Bildreihenfolge",
        homework_deadline: "27.06.2026, 23:59",
        homework_goal: "Sicher in Präsentation gehen",
        homework_description: "Endgültige Bildreihenfolge + Stichwort-Skript + PDF-Portfolio",
        homework_format: "1 PDF (Serie + Skript)",
        homework_learning_focus: "Präsentationsvorbereitung",
        tutorials: [],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
    {
      slug: "13-pruefung",
      name: "13 – Prüfungs-Session & Retrospektive",
      content: {
        component: "course_session",
        session_number: 13,
        date: "29.06.2026",
        time: "09:55-13:05",
        room: "K115",
        title: "Prüfungs-Session & Retrospektive",
        schwerpunkt: "Prüfung",
        description: "Der große Tag! Ihr präsentiert eure Abschlussarbeiten (8-12 Bilder als zusammenhängende Serie). Danach Retrospektive: Was habt ihr gelernt? Wie geht's weiter mit der Fotografie?",
        topics: "Prüfungspräsentationen\nBewertung & Feedback\nKurs-Retrospektive\nAusblick: Wege in der Fotografie",
        project_submission: "Prüfung: Abschlussarbeit",
        homework_number: "",
        homework_title: "",
        homework_deadline: "",
        homework_goal: "",
        homework_description: "",
        homework_format: "",
        homework_learning_focus: "",
        tutorials: [],
        materials: [],
        gallery_folder_id: "1234567890abcdef",
      },
    },
  ];

  const createdIds = [];
  for (const session of sessions) {
    const existing = findStoryBySlug(`kursportal/sessions/${session.slug}`);
    let result;
    if (existing && existing.id) {
      result = apiPut(`/stories/${existing.id}`, {
        story: {
          name: session.name,
          slug: session.slug,
          parent_id: sessionsFolderId,
          content: session.content,
          publish: 1,
        },
        publish: 1,
      });
      Logger.log(`  ✅ Session '${session.name}' aktualisiert (ID: ${existing.id})`);
      createdIds.push(existing.id);
    } else {
      result = apiPost("/stories", {
        story: {
          name: session.name,
          slug: session.slug,
          parent_id: sessionsFolderId,
          content: session.content,
          publish: 1,
        },
        publish: 1,
      });
      Logger.log(`  ✅ Session '${session.name}' erstellt (ID: ${result.story.id})`);
      createdIds.push(result.story.id);
    }
  }

  Logger.log(`✅ Alle ${sessions.length} Sessions erstellt!`);
  return createdIds;
}

// ============================================================
// MAIN
// ============================================================

function main() {
  Logger.log("🚀 STORYBLOK KURSPORTAL SETUP – Start");
  Logger.log("=========================================");

  if (CONFIG.TOKEN === "DEIN_MANAGEMENT_API_TOKEN_HIER") {
    throw new Error("❌ Bitte trage deinen Storyblok Management API Token in CONFIG.TOKEN ein!");
  }

  // 1. Components anlegen
  Logger.log("\n📦 SCHRITT 1: Components anlegen ...");
  const materialId = createComponentMaterial();
  const tutorialId = createComponentTutorial();
  const courseInfoId = createComponentCourseInfo();
  const courseSessionId = createComponentCourseSession(materialId, tutorialId);

  // 2. Folder-Struktur
  Logger.log("\n📁 SCHRITT 2: Folder-Struktur anlegen ...");
  const { kursportalId, sessionsId } = createFolders();

  // 3. Stories mit echten Daten
  Logger.log("\n📝 SCHRITT 3: Stories anlegen ...");
  createCourseInfoStory(kursportalId);
  createSessionStories(sessionsId);

  // Fertig!
  Logger.log("\n=========================================");
  Logger.log("🎉 SETUP KOMPLETT!");
  Logger.log(`   📦 4 Components: material, tutorial, course_info, course_session`);
  Logger.log(`   📁 2 Folder: Kursportal > Sessions`);
  Logger.log(`   📝 14 Stories: 1x Kurs-Info + 13x Sessions`);
  Logger.log(`   🌐 Alles published & ready to use!`);
  Logger.log("=========================================");
}

// ============================================================
// CLEANUP
// ============================================================

function cleanAll() {
  Logger.log("🧹 CLEANUP – Lösche alle Kursportal-Inhalte ...");

  if (CONFIG.TOKEN === "DEIN_MANAGEMENT_API_TOKEN_HIER") {
    throw new Error("❌ Bitte trage deinen Storyblok Management API Token in CONFIG.TOKEN ein!");
  }

  // 1. Stories löschen
  Logger.log("\n🗑️ Lösche Stories ...");
  let page = 1;
  let hasMore = true;
  while (hasMore) {
    const response = apiGet(`/stories?per_page=100&page=${page}`);
    const stories = response.stories || [];
    if (stories.length === 0) {
      hasMore = false;
      break;
    }

    const nonFolders = stories.filter(s => !s.is_folder);
    const folders = stories.filter(s => s.is_folder);

    for (const story of [...nonFolders, ...folders]) {
      if (story.full_slug && (story.full_slug.startsWith("kursportal") || story.full_slug === "kursportal")) {
        try {
          apiDelete(`/stories/${story.id}`);
          Logger.log(`  🗑️ Story '${story.name}' gelöscht`);
        } catch (e) {
          Logger.log(`  ⚠️ Konnte '${story.name}' nicht löschen: ${e.message}`);
        }
      }
    }
    page++;
    if (stories.length < 100) hasMore = false;
  }

  // 2. Components löschen
  Logger.log("\n🗑️ Lösche Components ...");
  const componentsToDelete = ["course_session", "course_info", "material", "tutorial"];
  const allComponents = apiGet("/components");
  for (const comp of (allComponents.components || [])) {
    if (componentsToDelete.includes(comp.name)) {
      try {
        apiDelete(`/components/${comp.id}`);
        Logger.log(`  🗑️ Component '${comp.name}' gelöscht`);
      } catch (e) {
        Logger.log(`  ⚠️ Konnte '${comp.name}' nicht löschen: ${e.message}`);
      }
    }
  }

  Logger.log("\n✅ Cleanup abgeschlossen! Du kannst jetzt 'main' erneut ausführen.");
}

// ============================================================
// HELPER
// ============================================================

function testCreateComponents() {
  const materialId = createComponentMaterial();
  const tutorialId = createComponentTutorial();
  createComponentCourseInfo();
  createComponentCourseSession(materialId, tutorialId);
}

function testCreateFolders() {
  createFolders();
}

function statusCheck() {
  Logger.log("📊 STATUS CHECK");
  Logger.log("================");

  const components = apiGet("/components");
  Logger.log(`\n📦 Components (${components.components.length}):`);
  for (const c of components.components) {
    Logger.log(`   - ${c.name} (ID: ${c.id}, root: ${c.is_root}, nestable: ${c.is_nestable})`);
  }

  const stories = apiGet("/stories?per_page=100");
  Logger.log(`\n📝 Stories (${stories.stories.length}):`);
  for (const s of stories.stories) {
    Logger.log(`   - ${s.full_slug} ${s.is_folder ? '📁' : '📄'} (ID: ${s.id}, component: ${s.content?.component || 'folder'})`);
  }
}
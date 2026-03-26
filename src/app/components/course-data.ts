/**
 * Course Data Layer – Makeup Academy
 * 
 * STORYBLOK INTEGRATION:
 * Fallback data mirrors Storyblok content structure.
 * Lena manages all content – sessions, texts, materials, images.
 * 
 * STATUS IS TIME-BASED:
 * No manual status field. App calculates from session date vs. today:
 *   - Past sessions → "completed"
 *   - First session with date >= today → "current"
 *   - Future sessions → "upcoming"
 */

export interface CourseMaterial {
  name: string;
  url: string;
  type: "pdf" | "zip" | "link" | "video";
  size?: string;
}

export const sampleMaterials: CourseMaterial[] = [
  { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
  { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
  { name: "Übungsmaterial Makeup-Chart", url: "#", type: "pdf", size: "1.2 MB" },
  { name: "Zusatz-Videotutorial", url: "https://www.youtube.com/watch?v=example-video", type: "video" },
];

export interface CourseTutorial {
  title: string;
  url: string;
  type: string;
  duration: string;
  language: string;
  whenToUse: string;
}

export interface CourseHomework {
  number: string;
  title: string;
  deadline: string;
  goal: string;
  description: string;
  format: string;
  learningFocus: string;
}

export interface CourseSessionRaw {
  id: string;
  sessionNumber: number;
  date: string;
  time: string;
  room: string;
  title: string;
  description: string;
  schwerpunkt: string;
  topics: string[];
  projectSubmission: string;
  homework: CourseHomework | null;
  tutorials: CourseTutorial[];
  materials: CourseMaterial[];
  galleryFolderId: string;
}

export type SessionStatus = "upcoming" | "completed" | "current";

export interface CourseSession extends CourseSessionRaw {
  status: SessionStatus;
}

export interface CourseInfo {
  title: string;
  subtitle: string;
  description: string;
  instructorName: string;
  instructorTitle: string;
  instructorImage: string;
  instructorBio: string;
  semester: string;
  schedule: string;
  room: string;
  credits: string;
  heroImage: string;
  highlights: string[];
  heroBadgeText: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  announcement: string;
  announcementType: "info" | "warning" | "success" | "";
  sectionTitleProgress: string;
  sectionTitleInstructor: string;
  sectionTitleHighlights: string;
  sectionTitleNextSessions: string;
  galleryFolderId: string;
  galleryPassword: string;
}

function parseGermanDate(dateStr: string): Date {
  const [day, month, year] = dateStr.split(".").map(Number);
  return new Date(year, month - 1, day);
}

function getToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function calculateSessionStatuses(sessions: CourseSessionRaw[]): CourseSession[] {
  const today = getToday();
  let currentFound = false;

  const sorted = [...sessions].sort((a, b) => {
    return parseGermanDate(a.date).getTime() - parseGermanDate(b.date).getTime();
  });

  return sorted.map((session) => {
    const sessionDate = parseGermanDate(session.date);
    let status: SessionStatus;

    if (sessionDate < today && !currentFound) {
      status = "completed";
    } else if (!currentFound) {
      status = "current";
      currentFound = true;
    } else {
      status = "upcoming";
    }

    return { ...session, status };
  });
}

export const courseInfo: CourseInfo = {
  title: "Makeup Academy",
  subtitle: "Professionelle Schminktechniken",
  description: "Von den Grundlagen des Makeups bis zur professionellen Anwendung – dieser Kurs vermittelt euch die Kunst des Schminkens. Theorie trifft Praxis: Jede Woche neue Techniken, Hands-on Übungen und kreative Looks.",
  instructorName: "Magdalena Johanna Bauer",
  instructorTitle: "Makeup Artist & Dozentin",
  instructorImage: "https://ik.imagekit.io/gq3scqylx/Braut/66a65edd91a1746f24918505_bauer_magdalena_business_31.jpg?updatedAt=1772725348831",
  instructorBio: "Professionelle Makeup Artistin mit Schwerpunkt Hochzeits-, Event- und Porträt-Makeup. Lena verbindet jahrelange Praxiserfahrung mit ihrer Leidenschaft für die Lehre.",
  semester: "2026",
  schedule: "Wöchentlich, nach Vereinbarung",
  room: "Studio Raum",
  credits: "Zertifikat",
  heroImage: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
  highlights: [
    "12 Kurseinheiten mit Theorie & Praxis",
    "5 Makeup-Projekte + Abschlussarbeit",
    "Wöchentliche Hausaufgaben mit Feedback",
    "Video-Tutorials & Produktkenntnisse",
    "Portfolio-Review & Zertifizierung",
  ],
  heroBadgeText: "Makeup Academy 2026",
  ctaPrimaryText: "Zum Kursplan",
  ctaSecondaryText: "Aktuelle Session",
  announcement: "Willkommen in der Makeup Academy! Der erste Termin ist am 23. März 2026.",
  announcementType: "info",
  sectionTitleProgress: "Kursfortschritt",
  sectionTitleInstructor: "Dozentin",
  sectionTitleHighlights: "Kurs-Highlights",
  sectionTitleNextSessions: "Nächste Sessions",
  galleryFolderId: "",
  galleryPassword: "",
};

const rawSessions: CourseSessionRaw[] = [
  {
    id: "01-kickoff",
    sessionNumber: 1,
    date: "23.03.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Kick-off, Hautanalyse & Grundlagen",
    schwerpunkt: "Grundlagen",
    description: "Willkommen in der Makeup Academy! Wir lernen uns kennen, besprechen den Kursplan und steigen direkt ein: Hauttypen erkennen, Produkte kennenlernen und erste Grundtechniken.",
    topics: [
      "Kursübersicht & Organisatorisches",
      "Hauttypen & Hautanalyse",
      "Makeup-Produkte: Foundation, Concealer, Puder",
      "Erste Hands-on Übung: Natürlicher Look",
    ],
    projectSubmission: "–",
    homework: {
      number: "HA1",
      title: "Hautanalyse & Produktkenntnis",
      deadline: "29.03.2026, 23:59",
      goal: "Hauttypen erkennen, Produkte ausprobieren",
      description: "Hautanalyse von 3 Personen, 5 Produkt-Swatches + kurze Reflexion",
      format: "ZIP mit Bildern + PDF",
      learningFocus: "Hauttypen, Grundprodukte",
    },
    tutorials: [
      { title: "Makeup Basics – Hautanalyse", url: "https://www.youtube.com/watch?v=example1", type: "YouTube Video", duration: "ca. 15 Min", language: "Deutsch", whenToUse: "Vor/nach Termin 1" },
      { title: "Foundation Guide", url: "https://www.youtube.com/watch?v=example2", type: "YouTube Video", duration: "ca. 20 Min", language: "Deutsch", whenToUse: "Selbststudium bis Termin 2" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "02-augen-makeup",
    sessionNumber: 2,
    date: "30.03.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Augen-Makeup: Smokey Eyes & Co.",
    schwerpunkt: "Augen",
    description: "Das Herzstück des Makeups: Augen betonen. Von natürlichen Looks bis Smokey Eyes – Techniken, Produkte und Fehler vermeiden.",
    topics: [
      "Augenformen & passende Looks",
      "Lidschatten-Techniken: Blending, Smokey Eyes",
      "Eyeliner & Mascara",
      "Korrektur von Fehlern",
    ],
    projectSubmission: "Start P1 (Tägliche Looks)",
    homework: {
      number: "HA2",
      title: "Augen-Looks üben",
      deadline: "12.04.2026, 23:59",
      goal: "Augen-Makeup-Techniken anwenden",
      description: "3 verschiedene Augen-Looks (natürlich, dramatisch, farbig) + Reflexion",
      format: "ZIP mit Bildern + PDF",
      learningFocus: "Augen-Makeup praktisch",
    },
    tutorials: [
      { title: "Smokey Eyes Tutorial", url: "https://www.youtube.com/watch?v=example3", type: "YouTube Video", duration: "ca. 18 Min", language: "Deutsch", whenToUse: "Nach Termin 2" },
      { title: "Eyeliner Techniken", url: "https://www.youtube.com/watch?v=example4", type: "YouTube Video", duration: "ca. 12 Min", language: "Deutsch", whenToUse: "Nach Termin 2" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "03-lippen-contour",
    sessionNumber: 3,
    date: "13.04.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Lippen & Contouring – Formen & Techniken",
    schwerpunkt: "Lippen & Contour",
    description: "Das Gesicht mit Licht und Schatten neu formen: Contouring für verschiedene Gesichtsformen, Highlight-Platzierung und perfekte Lippen-Definition.",
    topics: [
      "Gesichtsformen erkennen & optimal konturieren",
      "Contour vs. Highlight: Platzierung & Produkte",
      "Lippen-Definition & verschiedene Lippen-Looks",
      "Häufige Fehler & Korrektur",
    ],
    projectSubmission: "Start P1 (Braut-Makeup-Serie)",
    homework: {
      number: "HA3",
      title: "Contour & Lippen-Looks",
      deadline: "19.04.2026, 23:59",
      goal: "Contour und Lippen-Styling sicher anwenden",
      description: "3 Looks: Natürlich mit Contour, Highlight intensiv, Statement-Lippen",
      format: "ZIP mit 3 Bildern + PDF",
      learningFocus: "Contouring, Lippen-Makeup",
    },
    tutorials: [
      { title: "Contouring für Anfänger – Step by Step", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 20 Min", language: "Deutsch", whenToUse: "Vor Termin 3" },
      { title: "Lippen-Make-up perfekt auftragen", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 15 Min", language: "Deutsch", whenToUse: "Nach Termin 3" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "04-hochzeits-makeup-grundlagen",
    sessionNumber: 4,
    date: "20.04.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Hochzeits-Makeup Grundlagen & Vorbereitung",
    schwerpunkt: "Hochzeits-Makeup",
    description: "Der Traum jeder Braut: Das perfekte Hochzeits-Makeup! Wir lernen, was ein Braut-Makeup ausmacht, wie man es zeitfest macht und auf Fotos aussieht.",
    topics: [
      "Unterschied: Alltags vs. Hochzeits-Makeup",
      "Hautpreparation & Primer-Techniken",
      "Haltbarkeit über lange Stunden",
      "Hochzeits-Makeup im Fotolicht korrekt abstimmen",
    ],
    projectSubmission: "–",
    homework: {
      number: "HA4",
      title: "Hochzeits-Tests",
      deadline: "26.04.2026, 23:59",
      goal: "Hochzeits-Makeup-Konzept entwickeln",
      description: "2 verschiedene Braut-Looks + Skin-Care Routine vorher/nachher",
      format: "ZIP mit 4 Bildern + PDF (Produktliste)",
      learningFocus: "Hochzeits-Makeup, Haltbarkeit",
    },
    tutorials: [
      { title: "Braut-Make-up Anleitung – Hochzeits-Make-up Step by Step", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 25 Min", language: "Deutsch", whenToUse: "Vor Termin 4" },
      { title: "Make-up für Hochzeitsfotos: Tipps vom Profi", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 12 Min", language: "Deutsch", whenToUse: "Nach Termin 4" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "05-braut-komplettlook",
    sessionNumber: 5,
    date: "27.04.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Feedback P0 + Braut-Makeup Komplettlook",
    schwerpunkt: "Braut-Makeup Praxis",
    description: "Feedback auf eure Tests, dann ab in die Praxis: Komplettes Braut-Makeup von A-Z mit allen Schritten. Hautpreparation, Foundation, Highlight, Augen, Lippen.",
    topics: [
      "Feedback-Runde: Concept Sketches",
      "Braut-Makeup Schritt-für-Schritt live",
      "Timing & Effizienz bei der Anwendung",
      "Variationen: Klassisch vs. Modern",
    ],
    projectSubmission: "Abgabe P0 / Start P1 (Braut-Makeup)",
    homework: {
      number: "HA5",
      title: "Komplettes Braut-Makeup üben",
      deadline: "03.05.2026, 23:59",
      goal: "Braut-Makeup sicher durchführen",
      description: "Dokumentation: Komplettes Makeup-Foto + Before/After + Zeit-Notizen",
      format: "ZIP mit Bildern + PDF (Timing)",
      learningFocus: "Braut-Makeup End-to-End",
    },
    tutorials: [
      { title: "Hochzeits-Make-up komplett selbst machen – Schritt für Schritt", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 30 Min", language: "Deutsch", whenToUse: "Vor/nach Termin 5" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "06-event-makeup",
    sessionNumber: 6,
    date: "04.05.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Event & Gala Makeup – Dramatische Looks",
    schwerpunkt: "Event-Makeup",
    description: "Über den Hochzeitslook hinaus: Gala, Party, rote Teppich! Dramaturgie in Makeup, Statement-Eyes, bronzige Haut und wie man für Fotografie optimiert.",
    topics: [
      "Dramatische Augen-Looks: Smokey Eyes, Farbig, Grafisch",
      "Gold & Bronze Haut für Event-Looks",
      "Farb-Abstimmung zu Outfit & Jahreszeit",
      "Event-Makeup im Fotolicht testen",
    ],
    projectSubmission: "–",
    homework: {
      number: "HA6",
      title: "Event-Looks Kollektion",
      deadline: "10.05.2026, 23:59",
      goal: "Verschiedene Event-Looks sicher handhaben",
      description: "3 verschiedene Event-Looks (Gold, Drama-Eye, Farbig)",
      format: "ZIP mit 3 Bildern + PDF (Produktbeschreibung)",
      learningFocus: "Event-Makeup, Farben, Drama",
    },
    tutorials: [
      { title: "Smokey Eyes für Anfänger – Step-by-Step", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 18 Min", language: "Deutsch", whenToUse: "Vor Termin 6" },
      { title: "Dramatisches Abend-Make-up selber machen", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 20 Min", language: "Deutsch", whenToUse: "Nach Termin 6" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "07-hairstyling-basics",
    sessionNumber: 7,
    date: "11.05.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Hairstyling Basics – Makeup & Hair kombinieren",
    schwerpunkt: "Hair & Makeup Harmony",
    description: "Das Make-up ist nur die Hälfte! Wie Makeup und Frisur harmonieren. Hair-Basic Techniken, Kommunikation mit Friseurinnen und Koordination bei Events.",
    topics: [
      "Hair & Makeup Harmonie: Farben, Stil, Epoche",
      "Basic Hair-Styling Tipps für Makeup-Künstler",
      "Kommunikation mit der Styling-Partnerin",
      "Hochzeits-Frisuren-Trends & Make-up Match",
    ],
    projectSubmission: "Abgabe P1 / Start P2 (Make-up + Hair)",
    homework: {
      number: "HA7",
      title: "Make-up & Hair Portfolio",
      deadline: "17.05.2026, 23:59",
      goal: "Makeup und Hair koordinieren",
      description: "3 komplette Looks (Makeup + Hair-Styling) passend zueinander",
      format: "ZIP mit 3 Bildern + PDF (Styling-Notizen)",
      learningFocus: "Hair & Makeup Coordination",
    },
    tutorials: [
      { title: "Hochzeits-Frisuren & Hairstyles für Braut Make-up", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 20 Min", language: "Deutsch", whenToUse: "Vor Termin 7" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "08-augen-makeup-advanced",
    sessionNumber: 8,
    date: "18.05.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Augen-Makeup Fortgeschritten – Grafik & Technik",
    schwerpunkt: "Advanced Eyes",
    description: "Augen sind der Star! Grafische Eyeliner, Cut Crease, Glitter und 3D-Effekte. Fortgeschrittene Techniken für Show, Editorial und Hochzeit.",
    topics: [
      "Cut Crease & Grafische Liner",
      "Augen vergrößern & korrigieren",
      "Special Effects: Glitter, Perlen, 3D",
      "Augen-Makeup für verschiedene Augenformen optimieren",
    ],
    projectSubmission: "Start P3 (Augen-Spezial)",
    homework: {
      number: "HA8",
      title: "Grafische Augen-Looks",
      deadline: "24.05.2026, 23:59",
      goal: "Fortgeschrittene Augen-Techniken meistern",
      description: "2 grafische/spezielle Augen-Looks + 1 Korrektur-Beispiel",
      format: "ZIP mit 3 Bildern + PDF (Techniken)",
      learningFocus: "Advanced Eye-Makeup",
    },
    tutorials: [
      { title: "Cut Crease Augen Make-up Anleitung – Für Anfänger", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 15 Min", language: "Deutsch", whenToUse: "Vor Termin 8" },
      { title: "Grafische Eyeliner Tutorial – Schritt für Schritt", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 12 Min", language: "Deutsch", whenToUse: "Nach Termin 8" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "09-korrektur-camouflage",
    sessionNumber: 9,
    date: "01.06.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Korrektur & Camouflage – Professionelle Abdeckung",
    schwerpunkt: "Korrektur-Makeup",
    description: "Wie Profis arbeiten: Unebenheiten abdecken, Narben kaschieren, Tätowierungen abdecken und individuelle Hautprobleme elegant lösen.",
    topics: [
      "Farbtheorie für Korrektur: Grünstiche, Rötungen, Blauflecken",
      "Abdecktechniken für verschiedene Hautprobleme",
      "Narben & Tattoo Abdeckung",
      "Psychologische Aspekte: Sensibilität & Beratung",
    ],
    projectSubmission: "Abgabe P2 / Start P4 (Therapeutisch)",
    homework: {
      number: "HA9",
      title: "Korrektur-Fallstudien",
      deadline: "07.06.2026, 23:59",
      goal: "Professionelle Korrektur-Techniken anwenden",
      description: "3 Before/After Korrektur-Beispiele + Farbtheorie-Notizen",
      format: "ZIP mit 6 Bildern + PDF",
      learningFocus: "Korrektur-Makeup, Farbtheorie",
    },
    tutorials: [
      { title: "Rosacea und Rötungen abdecken – Make-up Tipps", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 10 Min", language: "Deutsch", whenToUse: "Vor Termin 9" },
      { title: "Tätowierungen abdecken – Step by Step", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 12 Min", language: "Deutsch", whenToUse: "Nach Termin 9" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "10-portfolio-geschaeft",
    sessionNumber: 10,
    date: "08.06.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Portfolio & Geschäftsgrundlagen – Vom Hobby zum Beruf",
    schwerpunkt: "Business/Portfolio",
    description: "Aus Leidenschaft wird Beruf! Portfolio-Aufbau, Preisfeststellung, Vertragsgrundlagen und wie man erste Kunden findet.",
    topics: [
      "Portfolio-Aufbau: Struktur, Bildauswahl, Präsentation",
      "Social Media für Makeup Artist: Instagram, TikTok, Website",
      "Preisgestaltung & Konditionen",
      "Rechtliche Grundlagen: Versicherung, Verträge, Datenschutz",
    ],
    projectSubmission: "M1: Portfolio-Entwurf",
    homework: {
      number: "HA10",
      title: "Mein Portfolio & Business-Plan",
      deadline: "14.06.2026, 23:59",
      goal: "Professionelles Portfolio starten",
      description: "12-15 beste Bilder + Portfolio-Struktur-Notizen + Preis-Übersicht",
      format: "1 PDF (Portfolio + Business-Grundlagen)",
      learningFocus: "Portfolio, Business-Basics",
    },
    tutorials: [
      { title: "Instagram für Makeup Artist – Tipps & Tricks", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 15 Min", language: "Deutsch", whenToUse: "Vor Termin 10" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "11-kundenberatung",
    sessionNumber: 11,
    date: "15.06.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Kundenberatung & Kommunikation – Das Künstlergespräch",
    schwerpunkt: "Beratung/Kommunikation",
    description: "Der Schlüssel zum Erfolg ist das Gespräch! Wie berät man Kunden richtig, wie lenkt man Erwartungen und baut man Vertrauen auf?",
    topics: [
      "Erstkonsultation: Fragen & Anamnese",
      "Kundenwünsche verstehen & professionelle Vorschläge",
      "Umgang mit schwierigen Kundinnen",
      "Vertrauensaufbau & Loyalität",
    ],
    projectSubmission: "Abgabe P3 / M2: Berater-Rollen Durchspielen",
    homework: {
      number: "HA11",
      title: "Beratungs-Rollenspiel & Feedback",
      deadline: "21.06.2026, 23:59",
      goal: "Kundenberatung sicher handhaben",
      description: "Video oder Protokoll: Beratungs-Gespräch mit Feedback-Notizen",
      format: "1 PDF oder Video-Link",
      learningFocus: "Kundenberatung, Kommunikation",
    },
    tutorials: [
      { title: "Kundenberatung im Beauty-Business", url: "https://www.youtube.com/watch?v=example", type: "YouTube Video", duration: "ca. 12 Min", language: "Deutsch", whenToUse: "Vor Termin 11" },
    ],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "12-abschlussarbeit-prep",
    sessionNumber: 12,
    date: "22.06.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Abschlussarbeit Vorbereitung & Generalprobe",
    schwerpunkt: "Prüfungsvorbereitung",
    description: "Die finale Runde! Ihr präsentiert eure nahezu fertige Abschlussarbeit, bekommt Feedback und übt die Präsentation.",
    topics: [
      "Präsentation üben: Selbstsicherheit & Ausstrahlung",
      "Bildauswahl & Reihenfolge optimieren",
      "Storytelling in der Abschlussarbeit",
      "Prüfungs-Ablauf & häufige Fragen",
    ],
    projectSubmission: "M3: Finale Abschlussarbeit (12-15 Bilder)",
    homework: {
      number: "HA12",
      title: "Präsentations-Skript",
      deadline: "27.06.2026, 23:59",
      goal: "Prüfung sicher meistern",
      description: "Finale Bildreihenfolge + Moderations-Skript + 2 Rehearsals Video",
      format: "1 PDF + Video",
      learningFocus: "Präsentation, Storytelling",
    },
    tutorials: [],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
  {
    id: "13-pruefung-abschluss",
    sessionNumber: 13,
    date: "29.06.2026",
    time: "10:00-13:00",
    room: "Studio Raum",
    title: "Prüfungs-Session & Kurs-Abschluss",
    schwerpunkt: "Prüfung",
    description: "Der große Tag! Ihr präsentiert eure Abschlussarbeit (12-15 Bilder aus 5 Monaten intensiven Lernens).",
    topics: [
      "Prüfungspräsentationen (alle Teilnehmer)",
      "Bewertung & ausführliches Feedback",
      "Kurs-Rückblick & persönliche Entwicklung",
      "Next Steps: Weitere Spezialisierungen & Networking",
    ],
    projectSubmission: "Prüfung: Finale Abschlussarbeit",
    homework: null,
    tutorials: [],
    materials: [
      { name: "Session Material Archive", url: "#", type: "zip", size: "3.5 MB" },
      { name: "Session Checkliste", url: "#", type: "pdf", size: "0.8 MB" },
    ],
    galleryFolderId: "",
  },
];

const rawSessionsWithMaterials: CourseSessionRaw[] = rawSessions.map((session) => ({
  ...session,
  materials: session.materials && session.materials.length > 0 ? session.materials : sampleMaterials,
}));

export const courseSessions: CourseSession[] = calculateSessionStatuses(rawSessionsWithMaterials);

export function getSessionById(id: string): CourseSession | undefined {
  return courseSessions.find((s) => s.id === id);
}

export function getCurrentSession(): CourseSession | undefined {
  return courseSessions.find((s) => s.status === "current");
}

export function getCompletedCount(): number {
  return courseSessions.filter((s) => s.status === "completed").length;
}

export function getProgressPercent(): number {
  if (courseSessions.length === 0) return 0;
  return Math.round((getCompletedCount() / courseSessions.length) * 100);
}

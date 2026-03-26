import { Link } from "react-router";
import {
  Palette,
  Calendar,
  Clock,
  MapPin,
  GraduationCap,
  ArrowRight,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Info,
  AlertTriangle,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCourse } from "../CourseContext";
import { useState } from "react";
import { Gallery } from "../Gallery";

const announcementStyles = {
  info: {
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-800",
    icon: Info,
  },
  warning: {
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-800",
    icon: AlertTriangle,
  },
  success: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
    icon: CheckCircle2,
  },
};

export function LandingPage() {
  const { courseInfo, sessions, getProgress, getCurrentSession, loading } = useCourse();
  const currentSession = getCurrentSession();
  const progress = getProgress();
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#b07b6f]/30 border-t-[#b07b6f]" />
          <p className="text-sm text-[#4f3d35]">Kursdaten werden geladen...</p>
        </div>
      </div>
    );
  }

  const showAnnouncement =
    !announcementDismissed &&
    courseInfo.announcement &&
    courseInfo.announcement.trim().length > 0 &&
    courseInfo.announcementType &&
    courseInfo.announcementType in announcementStyles;

  const announcementStyle = courseInfo.announcementType
    ? announcementStyles[courseInfo.announcementType as keyof typeof announcementStyles]
    : null;

  return (
    <div>
      {/* Announcement Banner (editable in Storyblok) */}
      <AnimatePresence>
        {showAnnouncement && announcementStyle && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className={`border-b ${announcementStyle.bg}`}>
              <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
                <div className="flex items-center gap-3">
                  <announcementStyle.icon className={`h-4 w-4 flex-shrink-0 ${announcementStyle.text}`} />
                  <p className={`text-[0.82rem] ${announcementStyle.text}`}>
                    {courseInfo.announcement}
                  </p>
                </div>
                <button
                  onClick={() => setAnnouncementDismissed(true)}
                  className="flex-shrink-0 rounded-lg p-1 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section (Lena Style) */}
      <section className="relative bg-[#f8f4ee] py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-sm tracking-wide uppercase text-[#b07b6f] mb-2">Makeup Academy</p>
              <h1 className="text-5xl md:text-6xl font-bold text-[#2c1c16] leading-tight mb-6">
                Einzigartig, wie Du.
              </h1>
              <p className="max-w-md text-[#4f3d35] text-lg leading-relaxed mb-8">
                {courseInfo.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/kursplan"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3f1f1a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5d2f2a]"
                >
                  Zum Kursplan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#3f1f1a] px-6 py-3 text-sm font-semibold text-[#3f1f1a] transition hover:bg-[#f0e8e1]"
                >
                  Jetzt buchen
                  <Calendar className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src={courseInfo.heroImage}
                  alt="Makeup Academy"
                  className="w-full h-[360px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#2c1c16] mb-4">Unsere Kurs-Highlights</h2>
              <p className="text-[#4f3d35] leading-relaxed mb-8">
                In der Makeup Academy lernst du alles von Hautanalyse über Kontur-Technik bis hin zu professionellem Hairstyling.
              </p>
              <ul className="space-y-3 text-[#4f3d35]">
                {courseInfo.highlights.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-[#b07b6f]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {sessions.slice(0, 3).map((session) => (
                <div key={session.id} className="rounded-xl border border-[#ebe3db] bg-[#fff] p-5 shadow-sm">
                  <p className="text-sm text-[#b07b6f] font-semibold">Session {session.sessionNumber}</p>
                  <h3 className="text-xl font-semibold text-[#2c1c16] leading-tight mt-1">{session.title}</h3>
                  <p className="text-sm text-[#4f3d35] mt-2">{session.description}</p>
                  <Link to={`/kursplan/${session.id}`} className="inline-flex items-center gap-2 text-[#b07b6f] mt-3 font-semibold text-sm">
                    Mehr erfahren <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Course Info Cards */}
      <section className="relative -mt-4 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Calendar, label: "Zeitraum", value: courseInfo.schedule },
            { icon: MapPin, label: "Raum", value: courseInfo.room },
            { icon: GraduationCap, label: "Credits", value: courseInfo.credits },
            { icon: Clock, label: "Sessions", value: `${sessions.length} Kurstermine` },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              className="group rounded-2xl border border-[#D9A282]/30 bg-[#F0E4DA]/60 p-4 transition-all hover:border-[#D9A282] hover:bg-[#F0E4DA]/80"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#D9A282]/20">
                <item.icon className="h-4.5 w-4.5 text-[#7F2E2C]" />
              </div>
              <p className="mb-0.5 text-xs text-[#1E0704]/60 uppercase tracking-wider font-semibold">{item.label}</p>
              <p className="text-sm text-[#1E0704]">{item.value}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Progress + Instructor Section */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-5">
          {/* Progress Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-xl border border-[#D9A282]/30 bg-[#F0E4DA]/60 p-6 lg:col-span-2"
          >
            <h3 className="mb-4 text-xs text-[#1E0704]/60 uppercase tracking-wider font-semibold">
              {courseInfo.sectionTitleProgress || "Kursfortschritt"}
            </h3>
            
            {/* Progress bar */}
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-[#1E0704]/8">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#b07b6f] to-[#8b4f48]"
              />
            </div>
            <p className="mb-6 text-xs text-[#1E0704]/60">
              {progress}% abgeschlossen · Session {sessions.findIndex(s => s.status === "current") + 1} von {sessions.length}
            </p>

            {/* Current session teaser */}
            {currentSession && (
              <Link
                to={`/kursplan/${currentSession.id}`}
                className="block rounded-xl border border-[#D9A282]/30 bg-[#F0E4DA]/40 p-4 transition-all hover:border-[#D9A282] hover:bg-[#F0E4DA]/60"
              >
                <p className="mb-1 text-xs text-[#7F2E2C] uppercase tracking-wider font-semibold">Aktuell</p>
                <p className="mb-1 text-sm text-[#1E0704] font-semibold">{currentSession.title}</p>
                <p className="text-xs text-[#1E0704]/60">{currentSession.date}</p>
              </Link>
            )}
          </motion.div>

          {/* Instructor Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="rounded-xl border border-[#D9A282]/30 bg-[#F0E4DA]/60 p-6 lg:col-span-3"
          >
            <h3 className="mb-5 text-xs text-[#1E0704]/60 uppercase tracking-wider font-semibold">
              {courseInfo.sectionTitleInstructor || "Kursleitung"}
            </h3>
            
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-[#1E0704]/8">
                <img
                  src={courseInfo.instructorImage}
                  alt={courseInfo.instructorName}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-base font-semibold text-[#1E0704]">{courseInfo.instructorName}</h4>
                <p className="mb-3 text-xs text-[#7F2E2C] font-semibold">{courseInfo.instructorTitle}</p>
                <p className="text-sm text-[#1E0704]/70" style={{ lineHeight: 1.6 }}>
                  {courseInfo.instructorBio}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Course Highlights */}
      {courseInfo.highlights.length > 0 && (
        <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <h2 className="mb-6 text-sm text-[#1E0704]/60 uppercase tracking-wider font-semibold">
              {courseInfo.sectionTitleHighlights || "Kurs-Highlights"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {courseInfo.highlights.map((highlight, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-[#D9A282]/30 bg-[#F0E4DA]/40 p-4 hover:bg-[#F0E4DA]/60 transition"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#7F2E2C]" />
                  <span className="text-sm text-[#1E0704]">{highlight}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>
      )}

      {/* Quick Access: Nächste Sessions */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm text-[#1E0704]/60 uppercase tracking-wider font-semibold">
              {courseInfo.sectionTitleNextSessions || "Nächste Sessions"}
            </h2>
            <Link
              to="/kursplan"
              className="flex items-center gap-1 text-sm text-[#7F2E2C] transition-colors hover:text-[#1E0704] font-semibold"
            >
              Alle anzeigen <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sessions
              .filter((s) => s.status === "current" || s.status === "upcoming")
              .slice(0, 3)
              .map((session) => (
                <Link
                  key={session.id}
                  to={`/kursplan/${session.id}`}
                  className="group rounded-lg border border-[#D9A282]/30 bg-[#F0E4DA]/40 p-5 transition-all hover:border-[#D9A282] hover:bg-[#F0E4DA]/60"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-md bg-[#D9A282]/20 px-2 py-0.5 text-xs text-[#7F2E2C] font-semibold">
                      #{session.sessionNumber}
                    </span>
                    {session.status === "current" ? (
                      <span className="flex items-center gap-1 rounded-full bg-[#D9A282]/20 px-2 py-0.5 text-xs text-[#7F2E2C] font-semibold">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#7F2E2C]" />
                        Aktuell
                      </span>
                    ) : (
                      <span className="text-xs text-[#1E0704]/50">{session.date}</span>
                    )}
                  </div>
                  <h3 className="mb-2 text-sm text-[#1E0704] font-semibold transition-colors group-hover:text-[#7F2E2C]">
                    {session.title}
                  </h3>
                  <p className="text-xs text-[#1E0704]/60 line-clamp-2" style={{ lineHeight: 1.5 }}>
                    {session.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-xs text-[#7F2E2C] transition-colors group-hover:text-[#1E0704]">
                    Details ansehen <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              ))}
          </div>
        </motion.div>
      </section>

      {/* Homepage Gallery – Vergangene Kurse */}
      {courseInfo.galleryFolderId && (
        <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Gallery
              folderId={courseInfo.galleryFolderId}
              password={courseInfo.galleryPassword}
              title="Galerie – Vergangene Kurse"
              subtitle="Impressionen aus dem Kurs Digitale Fotografie"
            />
          </motion.div>
        </section>
      )}
    </div>
  );
}
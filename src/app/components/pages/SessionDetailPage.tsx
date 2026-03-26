import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  Calendar,
  Clock,
  BookOpen,
  ClipboardList,
  Play,
  ExternalLink,
  Download,
  Target,
  FileText,
} from "lucide-react";
import { motion } from "motion/react";
import { useCourse } from "../CourseContext";

export function SessionDetailPage() {
  const { sessionId } = useParams();
  const { sessions, getSessionById, loading } = useCourse();
  const session = getSessionById(sessionId || "");

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#b07b6f]/30 border-t-[#b07b6f]" />
          <p className="text-sm text-[#4f3d35]">Session wird geladen...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <h1 className="mb-4 text-2xl font-bold text-[#1E0704]">Session nicht gefunden</h1>
          <p className="mb-8 text-[#4f3d35]">Die angeforderte Kursstunde existiert nicht.</p>
          <Link
            to="/kursplan"
            className="inline-flex items-center gap-2 rounded-full border border-[#D9A282] bg-[#1E0704] px-6 py-3 text-sm font-semibold text-white hover:bg-[#7F2E2C] transition"
          >
            <ArrowLeft className="h-4 w-4" /> Zurück zum Kursplan
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero/Header Section */}
      <div className="bg-[#F0E4DA]/60 py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              to="/kursplan"
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#7F2E2C] transition hover:text-[#1E0704]"
            >
              <ArrowLeft className="h-4 w-4" /> Kursplan
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-[#1E0704]/8 px-3 py-1.5 text-xs font-semibold text-[#7F2E2C]">
                Session #{session.sessionNumber}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-[#1E0704]/60">
                <Calendar className="h-3.5 w-3.5" />
                {session.date}
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#1E0704]/60">
                <Clock className="h-3.5 w-3.5" />
                {session.time}
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-[#1E0704] mb-4" style={{ lineHeight: 1.1 }}>
              {session.title}
            </h1>

            <p className="text-[#1E0704]/70 text-lg leading-relaxed max-w-2xl">
              {session.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="mx-auto max-w-4xl px-4 sm:px-6 py-12 md:py-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Topics */}
            {session.topics.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1E0704] mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-[#D9A282]" />
                  Themen dieser Session
                </h2>
                <div className="space-y-3">
                  {session.topics.map((topic, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 rounded-lg border border-[#1E0704]/8 bg-[#F0E4DA]/40 px-4 py-3"
                    >
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-md bg-[#D9A282]/20 text-sm font-semibold text-[#7F2E2C]">
                        {i + 1}
                      </span>
                      <span className="text-[#1E0704] text-sm">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Homework */}
            {session.homework && (
              <div className="bg-[#F0E4DA]/60 rounded-xl p-6 border border-[#D9A282]/30">
                <h3 className="text-lg font-semibold text-[#7F2E2C] mb-3 flex items-center gap-2">
                  <ClipboardList className="h-5 w-5" />
                  Hausaufgabe: {session.homework.number}
                </h3>
                <h4 className="text-[#1E0704] font-semibold mb-2 text-base">{session.homework.title}</h4>
                <p className="text-[#1E0704]/70 text-sm mb-4">{session.homework.description}</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-white px-4 py-3 border border-[#1E0704]/8">
                    <p className="text-xs text-[#1E0704]/50 uppercase tracking-wide mb-1 font-semibold">Ziel</p>
                    <p className="text-sm text-[#1E0704]">{session.homework.goal}</p>
                  </div>
                  <div className="rounded-lg bg-white px-4 py-3 border border-[#1E0704]/8">
                    <p className="text-xs text-[#1E0704]/50 uppercase tracking-wide mb-1 font-semibold">Abgabe bis</p>
                    <p className="text-sm font-semibold text-[#7F2E2C]">{session.homework.deadline}</p>
                  </div>
                  <div className="rounded-lg bg-white px-4 py-3 border border-[#1E0704]/8 sm:col-span-2">
                    <p className="text-xs text-[#1E0704]/50 uppercase tracking-wide mb-1 font-semibold">Format</p>
                    <p className="text-sm text-[#1E0704]">{session.homework.format}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tutorials */}
            {session.tutorials.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1E0704] mb-4 flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Lernmaterialien & Videos
                </h2>
                <div className="space-y-3">
                  {session.tutorials.map((tut, i) => (
                    <a
                      key={i}
                      href={tut.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-lg border border-[#D9A282]/30 bg-[#F0E4DA]/40 px-4 py-3 hover:border-[#D9A282] hover:bg-[#F0E4DA]/60 transition"
                    >
                      <Play className="h-4 w-4 mt-0.5 text-[#D9A282] flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#1E0704]">{tut.title}</p>
                        <p className="text-xs text-[#1E0704]/60">{tut.duration} · {tut.type}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#1E0704]/30 flex-shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Materials Download */}
            {session.materials.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-[#1E0704] mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Materialien zum Download
                </h2>
                <div className="space-y-3">
                  {session.materials.map((mat, i) => (
                    <a
                      key={i}
                      href={mat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 rounded-lg border border-[#D9A282]/30 bg-[#F0E4DA]/40 px-4 py-3 hover:border-[#D9A282] hover:bg-[#F0E4DA]/60 transition"
                    >
                      <Download className="h-4 w-4 mt-0.5 text-[#D9A282] flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#1E0704]">{mat.name}</p>
                        <p className="text-xs text-[#1E0704]/60">{mat.type.toUpperCase()} {mat.size && `• ${mat.size}`}</p>
                      </div>
                      <ExternalLink className="h-4 w-4 text-[#1E0704]/30 flex-shrink-0 mt-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Project Submission Info */}
            {session.projectSubmission && session.projectSubmission !== "–" && (
              <div className="bg-[#D9A282]/10 rounded-xl p-6 border border-[#D9A282]/30">
                <h3 className="text-lg font-semibold text-[#7F2E2C] mb-3 flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Projekt dieser Session
                </h3>
                <p className="text-[#1E0704] text-sm">{session.projectSubmission}</p>
              </div>
            )}
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {/* Session Info Card */}
            <div className="rounded-xl border border-[#D9A282]/30 bg-[#F0E4DA]/60 p-5">
              <h3 className="text-sm font-bold text-[#7F2E2C] uppercase mb-4 tracking-wide">Session Info</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-xs text-[#1E0704]/60 uppercase tracking-wide mb-1 font-semibold">Status</p>
                  <p className="font-semibold text-[#1E0704]">
                    {session.status === "completed"
                      ? "✓ Abgeschlossen"
                      : session.status === "current"
                      ? "● Aktuelle Session"
                      : "○ Demnächst"}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#1E0704]/60 uppercase tracking-wide mb-1 font-semibold">Uhrzeit</p>
                  <p className="text-[#1E0704]">{session.time}</p>
                </div>
                <div>
                  <p className="text-xs text-[#1E0704]/60 uppercase tracking-wide mb-1 font-semibold">Datum</p>
                  <p className="text-[#1E0704]">{session.date}</p>
                </div>
                {session.schwerpunkt && (
                  <div>
                    <p className="text-xs text-[#1E0704]/60 uppercase tracking-wide mb-1 font-semibold">Fokus</p>
                    <p className="text-[#1E0704]">{session.schwerpunkt}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
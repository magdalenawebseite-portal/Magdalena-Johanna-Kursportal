import { Link } from "react-router";
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Circle,
  ArrowRight,
  FileText,
  Download,
  Radio,
  ClipboardList,
  Target,
  BookOpen,
  Tag,
} from "lucide-react";
import { motion } from "motion/react";
import { useCourse } from "../CourseContext";

export function CoursePlanPage() {
  const { sessions, getProgress, getCompletedCount, loading } = useCourse();
  const progress = getProgress();
  const completed = getCompletedCount();

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#b07b6f]/30 border-t-[#b07b6f]" />
          <p className="text-sm text-[#4f3d35]">Kursplan wird geladen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <h1 className="mb-2 text-4xl font-bold tracking-tight text-[#2c1c16] sm:text-5xl" style={{ lineHeight: 1.15 }}>
          Kursplan
        </h1>
        <p className="mb-6 text-sm text-[#4f3d35]">
          {sessions.length} Sessions · {completed} abgeschlossen
        </p>

        {/* Progress bar */}
        <div className="flex items-center gap-4">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ede2dc]">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-[#b07b6f] to-[#8b4f48]"
            />
          </div>
          <span className="text-sm text-[#4f3d35]">{progress}%</span>
        </div>
      </motion.div>

      {/* Session List */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-[#d6c4b9]" />

        <div className="flex flex-col gap-2 pl-16">
          {sessions.map((session, i) => (
            <div key={session.id} className="relative">
              {/* Timeline dot */}
              <div className="absolute -left-12 top-6 flex h-5 w-5 items-center justify-center rounded-full bg-white border border-[#d6c4b9]">
                {session.status === "completed" ? (
                  <CheckCircle2 className="h-[1.1rem] w-[1.1rem] text-[#7f675f] sm:h-5 sm:w-5" />
                ) : session.status === "current" ? (
                  <div className="relative flex items-center justify-center">
                    <Radio className="h-[1.1rem] w-[1.1rem] text-[#b07b6f] sm:h-5 sm:w-5" />
                    <span className="absolute -inset-1 animate-ping rounded-full bg-[#b07b6f]/20" />
                  </div>
                ) : (
                  <Circle className="h-[1.1rem] w-[1.1rem] text-[#c7b1a6] sm:h-5 sm:w-5" />
                )}
              </div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.05 * i }}
              >
                <Link
                  to={`/kursplan/${session.id}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#ece4df] bg-white p-4 shadow-sm transition hover:border-[#d6c4b9] hover:shadow-md sm:p-5"
                >

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <span className="text-[0.7rem] text-[#7f675f]">#{session.sessionNumber}</span>
                    <span className="text-[0.7rem] text-[#7f675f]">·</span>
                    <span className="flex items-center gap-1 text-[0.7rem] text-[#7f675f]">
                      <Calendar className="h-3 w-3" />
                      {session.date}
                    </span>
                    <span className="text-[0.7rem] text-[#7f675f]">·</span>
                    <span className="flex items-center gap-1 text-[0.7rem] text-[#7f675f]">
                      <Clock className="h-3 w-3" />
                      {session.time}
                    </span>
                    <span className="text-[0.7rem] text-[#7f675f]">·</span>
                    <span className="flex items-center gap-1 text-[0.7rem] text-[#7f675f]">
                      <MapPin className="h-3 w-3" />
                      {session.room}
                    </span>
                    {session.status === "current" && (
                      <span className="rounded-full bg-[#b07b6f]/10 px-2 py-0.5 text-[0.6rem] text-[#b07b6f]">
                        Aktuell
                      </span>
                    )}
                  </div>

                  <h3 className="mb-1 text-lg font-semibold text-[#2c1c16] sm:text-xl">
                    {session.title}
                  </h3>

                  {/* Schwerpunkt */}
                  {session.schwerpunkt && (
                    <p className="mb-1.5 flex items-center gap-1.5 text-sm text-[#836659]">
                      <Tag className="h-3 w-3 text-[#b07b6f]" />
                      {session.schwerpunkt}
                    </p>
                  )}

                  {/* Indicators row */}
                  <div className="flex flex-wrap items-center gap-3">
                    {/* Project submission */}
                    {session.projectSubmission && session.projectSubmission !== "–" && (
                      <span className="flex items-center gap-1 text-[0.68rem] text-[#7f675f]">
                        <Target className="h-3 w-3 text-[#b07b6f]" />
                        {session.projectSubmission}
                      </span>
                    )}

                    {/* Homework indicator */}
                    {session.homework && (
                      <span className="flex items-center gap-1 text-[0.68rem] text-[#7f675f]">
                        <ClipboardList className="h-3 w-3 text-[#b07b6f]" />
                        {session.homework.number}: {session.homework.title}
                      </span>
                    )}

                    {/* Tutorials indicator */}
                    {session.tutorials.length > 0 && (
                      <span className="flex items-center gap-1 text-[0.68rem] text-[#7f675f]">
                        <BookOpen className="h-3 w-3 text-[#b07b6f]" />
                        {session.tutorials.length} Tutorial{session.tutorials.length !== 1 ? "s" : ""}
                      </span>
                    )}

                    {/* Materials indicator */}
                    {session.materials.length > 0 && (
                      <span className="flex items-center gap-1 text-[0.68rem] text-[#7f675f]">
                        <FileText className="h-3 w-3 text-[#b07b6f]" />
                        {session.materials.length} Material{session.materials.length !== 1 ? "ien" : ""}
                      </span>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center">
                  <ArrowRight className="h-4 w-4 text-[#b07b6f] transition-all group-hover:translate-x-0.5 group-hover:text-[#8b4f48]" />
                </div>
              </Link>
            </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

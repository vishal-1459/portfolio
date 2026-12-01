import { Mail, ShieldCheck, FileText, Sparkles } from 'lucide-react';

export default function ProjectPreview({ project }) {
  if (project.previewType === 'image' && project.screenshot) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-zinc-950">
        <img
          src={project.screenshot}
          alt={`${project.name} application screenshot`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>
    );
  }

  if (project.previewType === 'ai-gallery' && project.screenshot) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#0c0c10]">
        <img
          src={project.screenshot}
          alt="Generated artwork sample from AI Image Generator repository"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />
        {/* Floating Prompt Pill inspired by CreatePost.jsx */}
        <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-black/70 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-200">
            <span className="inline-flex items-center gap-1.5 truncate">
              <Sparkles className="h-3 w-3 shrink-0 text-violet-400" />
              gemini-2.0-flash-preview-image-generation
            </span>
            <span className="shrink-0 rounded bg-violet-500/25 px-1.5 py-0.5 text-[10px] text-violet-200">
              Cloudinary
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (project.previewType === 'outreach-dashboard') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0f1016] via-[#13141c] to-[#09090b] p-4 text-zinc-100">
        {/* Top mock window chrome */}
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-[10px] text-zinc-400">FastAPI • SQLite • React 18</span>
        </div>

        {/* Verified Outreach-Hub metrics */}
        <div className="my-auto grid grid-cols-3 gap-2 py-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <FileText className="h-3.5 w-3.5 text-violet-400" />
            <p className="mt-1.5 text-sm font-bold tracking-tight">1,842</p>
            <p className="text-[10px] text-zinc-400">PDF Contacts</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <p className="mt-1.5 text-sm font-bold tracking-tight">SQLite</p>
            <p className="text-[10px] text-zinc-400">Dup Guard</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <Mail className="h-3.5 w-3.5 text-sky-400" />
            <p className="mt-1.5 text-sm font-bold tracking-tight">Dry Run</p>
            <p className="text-[10px] text-zinc-400">SMTP Safe</p>
          </div>
        </div>

        {/* Endpoint bar */}
        <div className="flex items-center justify-between rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1.5 font-mono text-[10px] text-violet-200">
          <span>POST /send • confirm: true</span>
          <span className="text-emerald-300">200 OK</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-zinc-950 text-xs font-mono text-zinc-400">
      {project.name}
    </div>
  );
}

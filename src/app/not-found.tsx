import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";

export default function NotFoundPage() {
  return (
    <PublicShell>
      <div className="py-28 px-4 text-center max-w-xl mx-auto space-y-6">
        <div className="h-14 w-14 rounded-2xl bg-[#111827] border border-slate-800 flex items-center justify-center mx-auto">
          <Code2 className="h-7 w-7 text-[#00c6ff]" />
        </div>
        <div className="space-y-2">
          <p className="text-sm font-mono text-[#00e676]">404 // SAYFA BULUNAMADI</p>
          <h1 className="text-3xl font-bold text-white">
            Aradığınız sayfa mevcut değil
          </h1>
          <p className="text-sm text-slate-400">
            Bağlantı taşınmış veya kaldırılmış olabilir. Ana sayfadan devam
            edebilirsiniz.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-[#0b1120] bg-gradient-to-r from-[#00c6ff] to-[#00e676]"
        >
          <ArrowLeft className="h-4 w-4" />
          Ana Sayfaya Dön
        </Link>
      </div>
    </PublicShell>
  );
}

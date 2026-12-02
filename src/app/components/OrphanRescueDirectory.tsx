import Link from "next/link";
import orphanLinks from "@/data/orphanRescueLinks.json";

export default function OrphanRescueDirectory({ title = "特集・エリア別ガイド 全件インデックス" }: { title?: string }) {
  return (
    <section className="mt-12 p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
      <h2 className="text-base font-black text-emerald-950 border-b border-stone-200 pb-2">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5 text-[11px]">
        {(orphanLinks as string[]).map((href) => (
          <Link
            key={href}
            href={href}
            className="text-teal-800 hover:underline truncate py-0.5"
          >
            {href.replace(/^\/|\/$/g, "")}
          </Link>
        ))}
      </div>
    </section>
  );
}

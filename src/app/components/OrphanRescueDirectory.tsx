import Link from "next/link";
import orphanLinks from "@/data/orphanRescueLinks.json";

export default function OrphanRescueDirectory({
  title = "特集・エリア別ガイド 全件インデックス",
  part = "all",
}: {
  title?: string;
  part?: "all" | "first" | "second";
}) {
  const links = orphanLinks as string[];
  const mid = Math.ceil(links.length / 2);
  const sliced =
    part === "first" ? links.slice(0, mid) : part === "second" ? links.slice(mid) : links;

  return (
    <section className="mt-12 p-6 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
      <h2 className="text-base font-black text-emerald-950 border-b border-stone-200 pb-2">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-1.5 text-[11px] [&_a]:text-teal-800 [&_a:hover]:underline [&_a]:truncate [&_a]:py-0.5">
        {sliced.map((href) => (
          <Link key={href} href={href}>
            {href.replace(/^\/|\/$/g, "")}
          </Link>
        ))}
      </div>
    </section>
  );
}

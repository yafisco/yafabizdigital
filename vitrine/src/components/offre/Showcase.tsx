"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Reveal from "@/components/ui/Reveal";

const PAGE_WIDTH = 1280;
const PAGE_HEIGHT = 800;

type Project = {
  title: string;
  kind: string;
  tech: string;
  status: "En ligne" | "Terminé" | "En cours de finalisation";
  desc: string;
  note?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
};

// Les projets affichés. Captures réelles dans /public/media. Le premier est mis en avant sur toute la largeur.
const projects: Project[] = [
  {
    title: "Leeral",
    kind: "Application de gestion",
    tech: "Next.js · Supabase",
    status: "En ligne",
    desc: "Ventes, dettes des clients, stock et caisse des petits commerces du Sénégal, sur téléphone. L'application dit qui relancer et prépare le message WhatsApp.",
    note: "Un produit YAFABiz Digital. Essai gratuit de 14 jours, démo ouverte à tous.",
    href: "https://leeral-eight.vercel.app",
    image: "/media/leeral-accueil.webp",
    imageAlt: "Page d'accueil de Leeral : « Voyez clair dans votre argent », avec l'écran de l'application sur un téléphone",
  },
  {
    title: "LifeTrack 365",
    kind: "Application web",
    tech: "Next.js",
    status: "En ligne",
    desc: "Piloter son année : des objectifs mesurables, les tâches du jour et des habitudes suivies, du 1er janvier au 31 décembre.",
    href: "https://lifetrack365.vercel.app",
    image: "/media/lifetrack365-accueil.webp",
    imageAlt: "Page d'accueil de LifeTrack 365, avec un aperçu des priorités, des tâches et des habitudes",
  },
  {
    title: "Ayascope",
    kind: "Outil d'étude du Coran",
    tech: "Python · FastAPI",
    status: "En ligne",
    desc: "Une question en français, et la réponse réunit les versets, leur traduction, les racines et les commentaires, chacun avec sa source.",
    note: "Projet d'étude non commercial.",
    href: "https://ayascope.vercel.app",
    image: "/media/ayascope-accueil.webp",
    imageAlt: "Page d'accueil d'Ayascope : « Que veux-tu comprendre aujourd'hui ? », avec le médaillon des 114 sourates",
  },
  {
    title: "SIGMI",
    kind: "CRM multi-activités",
    tech: "Next.js · Supabase",
    status: "En cours de finalisation",
    desc: "Les clients, opportunités et projets des 6 pôles de GROUP MI réunis dans un seul outil, au lieu des fichiers Excel et des WhatsApp de chaque collaborateur.",
    note: "Développé par Ibrahima Yafa pendant son stage chez GROUP MI.",
    image: "/media/sigmi-dashboard.webp",
    imageAlt: "Tableau de bord de SIGMI : opportunités, pipeline, projets et collaborateurs",
  },
  {
    title: "YAFABiz Digital",
    kind: "Site vitrine",
    tech: "Next.js",
    status: "Terminé",
    desc: "Notre propre site : conçu et développé de A à Z, pensé mobile, contact WhatsApp intégré.",
    href: "/",
  },
];

export default function Showcase() {
  return (
    <section id="realisations" className="py-20">
      <Container>
        <SectionTitle
          overline="Réalisations"
          title={
            <>
              Jugez <span className="text-gradient-brand">sur pièce.</span>
            </>
          }
          subtitle="Ouvrez-les et essayez-les. Votre projet sera peut-être le prochain présenté ici."
        />
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {projects.map((p, i) => (
            <div key={p.title} className={i === 0 ? "md:col-span-2" : ""}>
              <Reveal delay={i === 0 ? 0 : ((i - 1) % 2) * 0.1}>
                <ProjectCard project={p} wide={i === 0} />
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectCard({ project: p, wide }: { project: Project; wide?: boolean }) {
  const pending = p.status === "En cours de finalisation";
  const external = p.href?.startsWith("http");
  const link = external ? { href: p.href, target: "_blank", rel: "noopener noreferrer" } : { href: p.href };
  const visual = (
    <BrowserFrame label={external ? p.href!.replace("https://", "") : `${p.title} · ${p.kind}`}>
      {p.image ? (
        <Image
          src={p.image}
          alt={p.imageAlt ?? ""}
          fill
          sizes={wide ? "(min-width: 768px) 640px, 100vw" : "(min-width: 768px) 560px, 100vw"}
          className="object-cover object-left-top"
        />
      ) : (
        <LivePreview src={p.href ?? "/"} title={p.title} />
      )}
    </BrowserFrame>
  );
  return (
    <article className={wide ? "grid gap-6 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10" : "flex h-full flex-col gap-6"}>
      {p.href ? (
        <a {...link} aria-label={`Voir ${p.title}${external ? " (nouvel onglet)" : ""}`} className="group block">
          {visual}
        </a>
      ) : (
        <div className="group">{visual}</div>
      )}
      <div className="flex flex-1 flex-col items-start">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className={`font-extrabold text-white ${wide ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
          <span
            className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
            style={
              pending
                ? { background: "rgba(255,122,26,0.12)", color: "var(--color-brand-light)" }
                : { background: "rgba(255,255,255,0.08)", color: "#fff" }
            }
          >
            {p.status}
          </span>
        </div>
        <div className="mt-1 text-sm font-semibold text-gradient-brand">
          {p.kind} · {p.tech}
        </div>
        <p className={`mt-4 text-white/85 ${wide ? "text-base sm:text-lg" : "text-base"}`}>{p.desc}</p>
        {p.note && (
          <p className="mt-3 text-sm" style={{ color: "var(--color-muted)" }}>
            {p.note}
          </p>
        )}
        {p.href && (
          <a
            {...link}
            className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold transition hover:opacity-80"
            style={{ color: "var(--color-brand-light)" }}
          >
            {external ? `Ouvrir ${p.title}` : "Visiter le site"} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function BrowserFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div
      className="overflow-hidden rounded-2xl transition-transform duration-500 group-hover:-translate-y-1"
      style={{ border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 30px 70px rgba(0,0,0,0.5)" }}
    >
      <div className="flex items-center gap-3 px-4 py-3" style={{ background: "var(--color-navy)" }}>
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-300/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
        </div>
        <span className="truncate rounded-md px-3 py-1 text-xs text-white/60" style={{ background: "rgba(255,255,255,0.06)" }}>
          {label}
        </span>
      </div>
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${PAGE_WIDTH} / ${PAGE_HEIGHT}`, maxWidth: "100%", background: "var(--color-night)" }}
      >
        {children}
      </div>
    </div>
  );
}

// Aperçu du site lui-même, réduit à la largeur de la carte.
function LivePreview({ src, title }: { src: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const o = new ResizeObserver(() => setScale(el.clientWidth / PAGE_WIDTH));
    o.observe(el);
    return () => o.disconnect();
  }, []);
  return (
    <div ref={box} className="absolute inset-0">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
        style={{ width: PAGE_WIDTH, height: PAGE_HEIGHT, transform: `scale(${scale})` }}
      />
    </div>
  );
}

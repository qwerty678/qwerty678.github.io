import { useMemo, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  Sparkles,
  SprayCan,
  Wrench,
  ChefHat,
  ConciergeBell,
  ShieldCheck,
  BadgeCheck,
  Clock,
  FileCheck,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Star,
  Copy,
  Check,
  MapPin,
  Users,
  Banknote,
  Umbrella,
  Languages,
  CalendarClock,
  Quote,
  ChevronDown,
  Send,
} from "lucide-react";
import { useRef } from "react";

const PHONE_DISPLAY = "09 80 09 04 41";
const PHONE_LINK = "tel:+33980090441";
const EMAIL = "ouvriers@gmail.com";
const PRICE = 18;

const HERO_IMG_MAIN =
  "https://images.pexels.com/photos/6197108/pexels-photo-6197108.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const HERO_IMG_SMALL =
  "https://images.pexels.com/photos/6937428/pexels-photo-6937428.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      custom={delay}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const SERVICES = [
  {
    icon: Sparkles,
    title: "Femme de ménage",
    desc: "Ménage rigoureux pour bureaux, copropriétés, commerces, gîtes et domiciles. Repassage, vitres, remise en état.",
    tags: ["Bureaux", "Copropriété", "Airbnb"],
    img: "https://images.pexels.com/photos/9462620/pexels-photo-9462620.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  },
  {
    icon: SprayCan,
    title: "Agent d'entretien",
    desc: "Entretien courant et technique des locaux : sols, sanitaires, parties communes, sortie poubelles, petites manutentions.",
    tags: ["Locaux pro", "Écoles", "Résidences"],
    img: "https://images.pexels.com/photos/6195129/pexels-photo-6195129.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    icon: Wrench,
    title: "Technicien PL & UA",
    desc: "Techniciens polonais et ukrainiens expérimentés : second œuvre, montage, maintenance, bricolage pro, peinture, plâtrerie.",
    tags: ["Second œuvre", "Montage", "Rénovation"],
    img: "https://images.pexels.com/photos/8985449/pexels-photo-8985449.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    icon: ChefHat,
    title: "Plongeur",
    desc: "Plongeurs rapides et endurants pour restaurants, collectivités et traiteurs. Service continu, coup de feu, extra week-end.",
    tags: ["Restauration", "Collectivité", "Extra"],
    img: "https://images.pexels.com/photos/8629124/pexels-photo-8629124.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
  {
    icon: ConciergeBell,
    title: "Commis francophone",
    desc: "Commis de cuisine et de salle francophones : mise en place, dressage, service, aide cuisinier. Présentation impeccable.",
    tags: ["Mise en place", "Service", "Aide cuisine"],
    img: "https://images.pexels.com/photos/6937464/pexels-photo-6937464.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Contactez-nous",
    desc: "Un appel ou un e-mail suffit. Décrivez le poste, les horaires et la date de démarrage.",
    icon: Phone,
  },
  {
    n: "02",
    title: "On vous envoie le profil",
    desc: "Nous sélectionnons une personne disponible, ponctuelle et adaptée à votre besoin.",
    icon: Users,
  },
  {
    n: "03",
    title: "Vous payez 18 €/h",
    desc: "Facture simple, toutes taxes comprises. Charges sociales et assurance déjà incluses.",
    icon: Banknote,
  },
];

const FAQS = [
  {
    q: "Que comprend exactement le tarif de 18 €/h ?",
    a: "Tout. Le taux horaire de 18 € est TTC, toutes taxes comprises. Il inclut le salaire de l'intervenant, les charges sociales et patronales, ainsi que l'assurance. Vous n'avez aucun bulletin de paie à gérer, aucune déclaration URSSAF, aucun coût caché. Une seule facture, au nombre d'heures réellement effectuées.",
  },
  {
    q: "Qui sont vos techniciens polonais et ukrainiens ?",
    a: "Ce sont des ouvriers et techniciens expérimentés, habitués aux chantiers et à la maintenance en France : second œuvre, peinture, montage de meubles et cuisines, petite plomberie et électricité de base, entretien technique. Sérieux, outillés et encadrés par notre équipe.",
  },
  {
    q: "Vos plongeurs et commis parlent-ils français ?",
    a: "Oui. Nos plongeurs et commis mis à disposition pour la restauration sont francophones. Ils comprennent les consignes du chef, s'intègrent vite à la brigade et assurent mise en place, plonge, dressage et service avec une présentation soignée.",
  },
  {
    q: "En combien de temps pouvez-vous envoyer quelqu'un ?",
    a: "Très vite. Pour les besoins courants (ménage, plonge, commis), nous pouvons souvent proposer quelqu'un sous 24 à 48h selon vos horaires. Appelez-nous au 09 80 09 04 41 pour une disponibilité immédiate.",
  },
  {
    q: "Y a-t-il un minimum d'heures ou un engagement ?",
    a: "Non. Pas d'abonnement, pas d'engagement longue durée. Vous utilisez notre personnel quand vous en avez besoin : quelques heures, une extra, un remplacement maladie ou une mission régulière. Vous ne payez que les heures effectuées.",
  },
  {
    q: "Comment se passe la facturation et l'assurance ?",
    a: "Chaque fin de mission, vous recevez une facture claire : heures × 18 € TTC. L'intervenant est couvert par notre assurance pendant ses heures chez vous, et toutes les charges sociales sont réglées par nos soins. Zéro paperasse pour vous.",
  },
];

function TopBar() {
  return (
    <div className="bg-[#0a162e] text-white text-[13px] font-medium">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <a href={PHONE_LINK} className="flex items-center gap-2 hover:text-[#ffc62e] transition-colors">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ffc62e] text-[#0a162e]">
            <Phone size={12} strokeWidth={2.5} />
          </span>
          <span className="tracking-wide">Tél. {PHONE_DISPLAY}</span>
        </a>
        <div className="hidden sm:flex items-center gap-2 text-white/80">
          <ShieldCheck size={15} className="text-[#ffc62e]" />
          <span>18 €/h TTC — charges sociales & assurance incluses</span>
        </div>
        <a
          href={`mailto:${EMAIL}`}
          className="flex items-center gap-2 hover:text-[#ffc62e] transition-colors"
        >
          <Mail size={14} className="text-[#ffc62e]" />
          <span className="hidden xs:inline sm:inline">{EMAIL}</span>
          <span className="sm:hidden">E-mail</span>
        </a>
      </div>
    </div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#0a162e]/10 bg-[#f7f7f2]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0a162e] font-display text-lg font-black text-[#ffc62e] shadow-lg">
            A
          </div>
          <div className="leading-tight">
            <div className="font-display text-xl font-black tracking-tight">
              ADF <span className="font-sans font-extrabold text-[#0a162e]/60">Interim</span>
            </div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0a162e]/50">
              Personnel • 18 €/h TTC
            </div>
          </div>
        </a>
        <nav className="hidden items-center gap-7 text-[14px] font-semibold text-[#0a162e]/80 lg:flex">
          <a href="#profils" className="hover:text-[#0a162e]">Nos profils</a>
          <a href="#tarif" className="hover:text-[#0a162e]">Tarif unique</a>
          <a href="#methode" className="hover:text-[#0a162e]">Comment ça marche</a>
          <a href="#faq" className="hover:text-[#0a162e]">FAQ</a>
          <a href="#contact" className="hover:text-[#0a162e]">Contact</a>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-2 rounded-full border-2 border-[#0a162e]/12 px-4 py-2.5 text-sm font-bold hover:border-[#0a162e] transition-all"
          >
            <Mail size={16} /> Devis express
          </a>
          <a
            href={PHONE_LINK}
            className="pulse-gold flex items-center gap-2 rounded-full bg-[#0a162e] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#16294f] transition-all"
          >
            <Phone size={16} className="text-[#ffc62e]" /> {PHONE_DISPLAY}
          </a>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#0a162e]/15 lg:hidden"
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#0a162e]/10 bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4 font-semibold">
              {[
                ["Nos profils", "#profils"],
                ["Tarif unique", "#tarif"],
                ["Comment ça marche", "#methode"],
                ["FAQ", "#faq"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 hover:bg-[#f7f7f2]"
                >
                  {label}
                </a>
              ))}
              <div className="flex gap-2 pt-2">
                <a
                  href={PHONE_LINK}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0a162e] px-4 py-3.5 text-white font-bold"
                >
                  <Phone size={17} className="text-[#ffc62e]" /> Appeler
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#ffc62e] px-4 py-3.5 font-bold"
                >
                  <Mail size={17} /> E-mail
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0a162e] text-white">
      <div className="hero-grid absolute inset-0" />
      <div className="absolute -top-32 -right-32 h-[500px] w-[500px] rounded-full bg-[#ffc62e]/15 blur-[120px]" />
      <div className="absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-blue-600/25 blur-[120px]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24 lg:pt-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[13px] font-semibold backdrop-blur"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Disponibles cette semaine — particuliers & pros
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-[42px] leading-[0.98] font-black tracking-tight sm:text-6xl lg:text-[72px]"
          >
            Du personnel fiable,{" "}
            <span className="relative inline-block text-[#ffc62e]">
              à 18&nbsp;€/h
              <svg
                viewBox="0 0 220 14"
                className="absolute -bottom-2 left-0 w-full"
                fill="none"
              >
                <path
                  d="M3 10.5C60 4 140 3 217 8.5"
                  stroke="#ffc62e"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.45"
                />
              </svg>
            </span>{" "}
            tout compris.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/75"
          >
            <strong className="text-white">ADF Interim</strong> vous envoie du personnel pour le
            travail : femme de ménage, agent d'entretien, technicien polonais et ukrainien,
            plongeur et commis francophone.{" "}
            <span className="text-[#ffc62e] font-semibold">
              Charges sociales et assurance incluses.
            </span>{" "}
            Zéro paperasse.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href={PHONE_LINK}
              className="group flex items-center justify-center gap-3 rounded-2xl bg-[#ffc62e] px-7 py-4 text-[16px] font-extrabold text-[#0a162e] shadow-[0_12px_40px_-8px_rgba(255,198,46,0.6)] hover:bg-[#ffdb6b] hover:-translate-y-0.5 transition-all"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0a162e] text-[#ffc62e]">
                <Phone size={17} strokeWidth={2.5} />
              </span>
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}?subject=Demande%20de%20personnel%20—%20ADF%20Interim`}
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-7 py-4 text-[16px] font-bold backdrop-blur hover:bg-white/20 transition-all"
            >
              <Mail size={18} /> {EMAIL}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13.5px] font-semibold text-white/70"
          >
            <span className="flex items-center gap-2">
              <BadgeCheck size={17} className="text-emerald-400" /> Sans engagement
            </span>
            <span className="flex items-center gap-2">
              <Umbrella size={17} className="text-emerald-400" /> Assuré & déclaré
            </span>
            <span className="flex items-center gap-2">
              <Clock size={17} className="text-emerald-400" /> Réponse le jour même
            </span>
          </motion.div>
        </div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-white/15 shadow-2xl">
            <img
              src={HERO_IMG_MAIN}
              alt="Équipe de nettoyage professionnelle"
              className="h-[420px] w-full object-cover sm:h-[480px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a162e]/70 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/95 p-3.5 text-[#0a162e] backdrop-blur">
              <div className="flex items-center gap-3">
                <img
                  src={HERO_IMG_SMALL}
                  alt="Brigade cuisine"
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div>
                  <div className="text-[13px] font-extrabold leading-tight">
                    Ménage • Entretien • Cuisine
                  </div>
                  <div className="flex items-center gap-1 text-[12px] font-semibold text-amber-600">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                    <span className="ml-1 text-[#0a162e]/60">Clients satisfaits</span>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-emerald-100 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                DISPO
              </div>
            </div>
          </div>

          {/* price badge */}
          <div className="animate-floaty absolute -top-5 -right-3 sm:-right-6">
            <div className="rotate-6 rounded-3xl bg-[#ffc62e] p-[3px] shadow-[0_20px_50px_-10px_rgba(255,198,46,0.7)]">
              <div className="rounded-[20px] bg-[#0a162e] px-6 py-4 text-center text-white">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#ffc62e]">
                  Tarif unique TTC
                </div>
                <div className="font-display text-5xl font-black leading-none">
                  18 €<span className="text-xl font-bold text-white/60">/h</span>
                </div>
                <div className="mt-1 text-[11.5px] font-semibold text-white/60">
                  charges + assurance incluses
                </div>
              </div>
            </div>
          </div>

          {/* small card */}
          <div className="animate-floaty absolute -bottom-6 -left-3 sm:-left-8 [animation-delay:1.2s]">
            <div className="flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 text-[#0a162e] shadow-2xl">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100">
                <CalendarClock size={22} className="text-emerald-700" />
              </div>
              <div>
                <div className="text-[13px] font-extrabold">Disponible dès demain 7h</div>
                <div className="text-[12px] font-medium text-[#0a162e]/60">
                  Appelez avant 18h aujourd'hui
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* marquee */}
      <div className="relative border-t border-white/10 bg-[#0d1d3a] py-3.5 overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-[13px] font-bold uppercase tracking-[0.18em] text-white/70">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-8">
              {[
                "Femme de ménage",
                "Agent d'entretien",
                "Technicien polonais",
                "Technicien ukrainien",
                "Plongeur",
                "Commis francophone",
                "18 €/h TTC",
              ].map((t) => (
                <span key={t + k} className="flex items-center gap-8">
                  <span>{t}</span>
                  <span className="text-[#ffc62e]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  const stats = [
    { v: "18 €", l: "/h TTC, tout inclus", icon: Banknote },
    { v: "24–48h", l: "délai d'envoi courant", icon: Clock },
    { v: "100%", l: "assuré & déclaré", icon: ShieldCheck },
    { v: "0", l: "paperasse pour vous", icon: FileCheck },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 -mt-0 pt-10">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.l} delay={i * 0.5}>
            <div className="flex items-center gap-4 rounded-2xl border border-[#0a162e]/10 bg-white p-5 shadow-[0_8px_30px_-12px_rgba(10,22,46,0.2)]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0a162e] text-[#ffc62e]">
                <s.icon size={22} />
              </div>
              <div>
                <div className="font-display text-2xl font-black leading-none">{s.v}</div>
                <div className="mt-1 text-[13px] font-semibold text-[#0a162e]/60">{s.l}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="profils" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 sm:px-6 lg:pt-24">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0a162e] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#ffc62e]">
              <Users size={14} /> Nos profils
            </div>
            <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
              Le bon profil,
              <br />
              envoyé <span className="underline decoration-[#ffc62e] decoration-[6px] underline-offset-[6px]">rapidement</span>.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#0a162e]/65 font-medium">
            Une seule entreprise, un seul tarif, tous les métiers dont vous avez besoin au
            quotidien — à la maison, au bureau ou en cuisine.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={i % 3}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#0a162e]/10 bg-white shadow-[0_10px_40px_-16px_rgba(10,22,46,0.25)] hover:shadow-[0_24px_60px_-16px_rgba(10,22,46,0.35)] hover:-translate-y-1.5 transition-all duration-300">
              <div className="relative h-52 overflow-hidden">
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a162e]/60 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-4 backdrop-blur">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0a162e] text-[#ffc62e]">
                    <s.icon size={16} />
                  </span>
                  <span className="text-[13px] font-extrabold">18 €/h TTC</span>
                </div>
                {s.title.includes("Technicien") && (
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-[#ffc62e] px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide">
                    <Languages size={13} strokeWidth={2.5} /> PL • UA
                  </div>
                )}
                {s.title.includes("Commis") && (
                  <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-emerald-400 px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wide text-[#0a162e]">
                    <Languages size={13} strokeWidth={2.5} /> Francophone
                  </div>
                )}
                <h3 className="absolute bottom-3 left-5 font-display text-[26px] font-black text-white drop-shadow-lg">
                  {s.title}
                </h3>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[14.5px] leading-relaxed text-[#0a162e]/70 font-medium">{s.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#f1eee2] px-3 py-1 text-[12px] font-bold text-[#0a162e]/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={`mailto:${EMAIL}?subject=Demande%20—%20${encodeURIComponent(s.title)}&body=${encodeURIComponent(
                    `Bonjour ADF Interim,\n\nJe souhaite un(e) ${s.title}.\nBesoin : \nDates / horaires : \nAdresse : \nTéléphone : \n\nMerci.`
                  )}`}
                  className="mt-5 flex items-center justify-between rounded-xl bg-[#0a162e]/[0.04] px-4 py-3 text-[14px] font-extrabold hover:bg-[#0a162e] hover:text-white transition-all group/btn"
                >
                  Demander ce profil
                  <ArrowRight size={17} className="group-hover/btn:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </Reveal>
        ))}

        {/* CTA card */}
        <Reveal delay={2}>
          <div className="flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#0a162e] p-7 text-white relative">
            <div className="hero-grid absolute inset-0 opacity-60" />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#ffc62e]/20 blur-3xl" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffc62e] text-[#0a162e]">
                <Phone size={22} strokeWidth={2.5} />
              </div>
              <h3 className="mt-5 font-display text-3xl font-black leading-tight">
                Besoin urgent
                <br />
                aujourd'hui ?
              </h3>
              <p className="mt-2 text-[14px] text-white/70 font-medium leading-relaxed">
                Appelez-nous, on vous dit immédiatement qui est disponible près de chez vous.
              </p>
            </div>
            <div className="relative mt-6 space-y-2.5">
              <a
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#ffc62e] py-3.5 font-extrabold text-[#0a162e] hover:bg-[#ffdb6b] transition-colors"
              >
                <Phone size={17} strokeWidth={2.5} /> {PHONE_DISPLAY}
              </a>
              <div className="text-center text-[12.5px] font-semibold text-white/60">
                Lun – Sam • 7h à 19h
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Pricing() {
  const [hours, setHours] = useState(20);
  const total = useMemo(() => hours * 4.33 * PRICE, [hours]);
  const fill = ((hours - 4) / (60 - 4)) * 100;

  return (
    <section id="tarif" className="mt-16 scroll-mt-24 bg-[#0a162e] py-16 text-white relative overflow-hidden lg:mt-24 lg:py-24">
      <div className="hero-grid absolute inset-0" />
      <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-[#ffc62e]/10 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ffc62e] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#0a162e]">
                <Banknote size={14} strokeWidth={2.5} /> Tarif unique
              </div>
              <h2 className="mt-5 font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-[56px]">
                18 €/h. <br />
                <span className="text-[#ffc62e]">Point final.</span>
              </h2>
              <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-white/70">
                Pas de grille compliquée, pas de surprise. Un seul prix, toutes taxes comprises,
                quel que soit le profil — ménage, entretien, technique ou cuisine.
              </p>
              <ul className="mt-7 space-y-3.5">
                {[
                  { icon: Banknote, t: "Salaire + charges sociales et patronales inclus" },
                  { icon: Umbrella, t: "Assurance professionnelle incluse" },
                  { icon: FileCheck, t: "Facture simple au réel — zéro paperasse" },
                  { icon: Clock, t: "Sans engagement, sans minimum caché" },
                ].map((row) => (
                  <li key={row.t} className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <row.icon size={19} />
                    </span>
                    <span className="text-[14.5px] font-bold">{row.t}</span>
                    <Check size={18} className="ml-auto shrink-0 text-emerald-400" strokeWidth={3} />
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="rounded-[28px] bg-[#f7f7f2] p-7 text-[#0a162e] shadow-2xl sm:p-9">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-black">Estimez votre coût</h3>
                <span className="rounded-full bg-[#0a162e] px-3 py-1 text-[12px] font-extrabold text-[#ffc62e]">
                  TTC
                </span>
              </div>
              <p className="mt-1.5 text-[13.5px] font-medium text-[#0a162e]/60">
                Déplacez le curseur selon vos heures par semaine.
              </p>

              <div className="mt-8 rounded-2xl border-2 border-dashed border-[#0a162e]/15 bg-white p-6 text-center">
                <div className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#0a162e]/50">
                  Heures / semaine
                </div>
                <div className="mt-1 font-display text-6xl font-black">
                  {hours}
                  <span className="text-2xl text-[#0a162e]/40">h</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={60}
                  value={hours}
                  onChange={(e) => setHours(Number(e.target.value))}
                  className="gold-range mt-5 w-full"
                  style={{ ["--fill" as string]: `${fill}%` }}
                />
                <div className="mt-2 flex justify-between text-[12px] font-bold text-[#0a162e]/40">
                  <span>4h</span>
                  <span>60h</span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#0a162e] p-5 text-white">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-white/50">
                    Par semaine
                  </div>
                  <div className="mt-1 font-display text-[28px] font-black leading-none">
                    {(hours * PRICE).toLocaleString("fr-FR")} €
                  </div>
                </div>
                <div className="rounded-2xl bg-[#ffc62e] p-5">
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0a162e]/60">
                    Par mois ≈
                  </div>
                  <div className="mt-1 font-display text-[28px] font-black leading-none">
                    {Math.round(total).toLocaleString("fr-FR")} €
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-[12px] font-medium text-[#0a162e]/50">
                Estimation indicative : {hours}h × 18 € TTC. Facturation au réel uniquement.
              </p>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={PHONE_LINK}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0a162e] py-3.5 text-[14.5px] font-extrabold text-white hover:bg-[#1a2f5a] transition-colors"
                >
                  <Phone size={16} className="text-[#ffc62e]" /> Commander
                </a>
                <a
                  href={`mailto:${EMAIL}?subject=Demande%20de%20devis%20—%20${hours}h%2Fsemaine&body=${encodeURIComponent(
                    `Bonjour ADF Interim,\n\nJ'aurais besoin d'environ ${hours}h par semaine.\nType de poste : \nHoraires souhaités : \nAdresse : \nTéléphone : \n\nMerci de me recontacter.`
                  )}`}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#0a162e] py-3 text-[14.5px] font-extrabold hover:bg-[#0a162e] hover:text-white transition-all"
                >
                  <Mail size={16} /> Devis par e-mail
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section id="methode" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 sm:px-6 lg:pt-24">
      <Reveal className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#0a162e]/12 bg-white px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em]">
          <CalendarClock size={14} /> Simple & rapide
        </div>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-black tracking-tight sm:text-5xl">
          En 3 étapes, c'est réglé.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] font-medium text-[#0a162e]/60">
          Pas de dossier, pas d'entretien d'embauche, pas de contrat de travail à gérer. On s'occupe de tout.
        </p>
      </Reveal>
      <div className="relative mt-10 grid gap-5 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-14 hidden border-t-2 border-dashed border-[#0a162e]/15 md:block" />
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i}>
            <div className="relative rounded-[24px] border border-[#0a162e]/10 bg-white p-7 text-center shadow-[0_10px_40px_-16px_rgba(10,22,46,0.2)]">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0a162e] text-[#ffc62e] shadow-lg relative z-10">
                <s.icon size={26} />
              </div>
              <div className="mt-4 font-display text-[13px] font-black tracking-[0.22em] text-[#0a162e]/35">
                ÉTAPE {s.n}
              </div>
              <h3 className="mt-1 font-display text-2xl font-black">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed font-medium text-[#0a162e]/60">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* testimonial strip */}
      <Reveal delay={1}>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="dot-pattern relative overflow-hidden rounded-[24px] border border-[#0a162e]/10 bg-white p-7 sm:p-9">
            <Quote size={44} className="text-[#ffc62e]" fill="currentColor" strokeWidth={0} />
            <p className="mt-3 font-display text-[22px] font-bold leading-snug sm:text-2xl">
              « Plongeur envoyé le lendemain pour un week-end de rush. Ponctuel, efficace, et une
              seule facture de 18 €/h. On ne s'occupe de rien. »
            </p>
            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a162e] text-[14px] font-black text-[#ffc62e]">
                MR
              </div>
              <div>
                <div className="text-[14px] font-extrabold">Karim B. — Restaurateur</div>
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[24px] bg-[#ffc62e] p-7 sm:p-9">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/25 blur-2xl" />
            <h3 className="font-display text-3xl font-black leading-tight">
              Remplacement maladie,
              <br />
              extra, renfort saisonnier ?
            </h3>
            <p className="mt-2 max-w-sm text-[14.5px] font-semibold text-[#0a162e]/70">
              Un seul numéro pour tout : ménage, entretien, technique, plonge et commis. On trouve
              la personne, vous gardez l'esprit tranquille.
            </p>
            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={PHONE_LINK}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#0a162e] px-6 py-3.5 font-extrabold text-white hover:bg-black transition-colors"
              >
                <Phone size={16} className="text-[#ffc62e]" /> {PHONE_DISPLAY}
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-[#0a162e]/20 px-6 py-3 font-extrabold hover:border-[#0a162e] hover:bg-white/40 transition-all"
              >
                Nous écrire <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-4 pt-16 sm:px-6 lg:pt-24">
      <Reveal className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#0a162e] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#ffc62e]">
          Questions fréquentes
        </div>
        <h2 className="mt-4 font-display text-4xl font-black tracking-tight sm:text-5xl">
          Tout ce qu'il faut savoir.
        </h2>
      </Reveal>
      <div className="mt-8 space-y-3">
        {FAQS.map((f, i) => {
          const open = openIdx === i;
          return (
            <Reveal key={f.q} delay={i * 0.3}>
              <div
                className={`overflow-hidden rounded-2xl border transition-all ${
                  open
                    ? "border-[#0a162e] bg-white shadow-[0_16px_40px_-16px_rgba(10,22,46,0.3)]"
                    : "border-[#0a162e]/10 bg-white hover:border-[#0a162e]/30"
                }`}
              >
                <button
                  onClick={() => setOpenIdx(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-[15px] font-extrabold sm:text-[16px]">{f.q}</span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                      open ? "bg-[#0a162e] text-[#ffc62e] rotate-180" : "bg-[#f1eee2]"
                    }`}
                  >
                    <ChevronDown size={18} strokeWidth={2.5} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <p className="px-5 pb-5 text-[14.5px] leading-relaxed font-medium text-[#0a162e]/70 sm:px-6 sm:pb-6">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState<"phone" | "mail" | null>(null);
  const [form, setForm] = useState({ name: "", phone: "", need: "Femme de ménage", message: "" });
  const [sent, setSent] = useState(false);

  const copy = async (text: string, which: "phone" | "mail") => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
    setCopied(which);
    setTimeout(() => setCopied(null), 1600);
  };

  const mailto = useMemo(() => {
    const subject = `Demande de personnel — ${form.need} (${form.name || "sans nom"})`;
    const body = `Bonjour ADF Interim,\n\nNom : ${form.name}\nTéléphone : ${form.phone}\nBesoin : ${form.need}\n\nDétails :\n${form.message}\n\nMerci de me recontacter.`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [form]);

  return (
    <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 sm:px-6 lg:pt-24 pb-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] bg-[#0a162e] text-white">
          <div className="hero-grid absolute inset-0" />
          <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#ffc62e]/15 blur-[100px]" />
          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_1fr] lg:p-14">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#ffc62e] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#0a162e]">
                <Send size={13} strokeWidth={2.5} /> Contactez-nous
              </div>
              <h2 className="mt-5 font-display text-4xl font-black leading-[1.02] sm:text-5xl">
                Dites-nous ce qu'il vous faut.{" "}
                <span className="text-[#ffc62e]">On s'occupe du reste.</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/70">
                Appelez, écrivez, ou remplissez le formulaire — réponse le jour même. Devis gratuit,
                sans engagement.
              </p>

              <div className="mt-7 space-y-3">
                <div className="flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#ffc62e] p-3.5 text-[#0a162e]">
                    <Phone size={22} strokeWidth={2.5} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/50">
                      Téléphone — 7j/7
                    </div>
                    <a href={PHONE_LINK} className="font-display text-2xl font-black hover:text-[#ffc62e] transition-colors">
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      onClick={() => copy("0980090441", "phone")}
                      className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                      title="Copier"
                    >
                      {copied === "phone" ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}
                    </button>
                    <a
                      href={PHONE_LINK}
                      className="hidden sm:flex h-10 items-center gap-1.5 rounded-xl bg-[#ffc62e] px-4 text-[13px] font-extrabold text-[#0a162e] hover:bg-[#ffdb6b] transition-colors"
                    >
                      Appeler <ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur">
                  <div className="flex shrink-0 items-center justify-center rounded-2xl bg-white p-3.5 text-[#0a162e]">
                    <Mail size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/50">
                      E-mail — réponse rapide
                    </div>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="block truncate text-[17px] font-extrabold hover:text-[#ffc62e] transition-colors"
                    >
                      {EMAIL}
                    </a>
                  </div>
                  <button
                    onClick={() => copy(EMAIL, "mail")}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                    title="Copier"
                  >
                    {copied === "mail" ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-emerald-400/10 border border-emerald-400/25 px-4 py-3.5 text-[13.5px] font-semibold text-emerald-200">
                  <MapPin size={18} className="shrink-0" />
                  Intervention chez vous — domicile, bureau, commerce, restaurant, chantier.
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#f7f7f2] p-6 text-[#0a162e] sm:p-8">
              {!sent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.location.href = mailto;
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <h3 className="font-display text-2xl font-black">Demande express — 30 secondes</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#0a162e]/60">
                        Votre nom *
                      </span>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Ex. Marie Dupont"
                        className="mt-1.5 w-full rounded-xl border border-[#0a162e]/15 bg-white px-4 py-3 text-[14.5px] font-semibold outline-none focus:border-[#0a162e] focus:ring-2 focus:ring-[#ffc62e]/60 placeholder:text-[#0a162e]/35 placeholder:font-medium"
                      />
                    </label>
                    <label className="block">
                      <span className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#0a162e]/60">
                        Téléphone *
                      </span>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Ex. 06 12 34 56 78"
                        className="mt-1.5 w-full rounded-xl border border-[#0a162e]/15 bg-white px-4 py-3 text-[14.5px] font-semibold outline-none focus:border-[#0a162e] focus:ring-2 focus:ring-[#ffc62e]/60 placeholder:text-[#0a162e]/35 placeholder:font-medium"
                      />
                    </label>
                  </div>
                  <label className="block">
                    <span className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#0a162e]/60">
                      J'ai besoin de…
                    </span>
                    <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {["Femme de ménage", "Agent d'entretien", "Technicien", "Plongeur", "Commis", "Autre"].map(
                        (n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setForm({ ...form, need: n })}
                            className={`rounded-xl border-2 px-2 py-2.5 text-[12.5px] font-extrabold transition-all ${
                              form.need === n
                                ? "border-[#0a162e] bg-[#0a162e] text-white"
                                : "border-[#0a162e]/12 bg-white hover:border-[#0a162e]/40"
                            }`}
                          >
                            {n}
                          </button>
                        )
                      )}
                    </div>
                  </label>
                  <label className="block">
                    <span className="text-[12.5px] font-extrabold uppercase tracking-wide text-[#0a162e]/60">
                      Votre besoin (dates, horaires, adresse)
                    </span>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      placeholder="Ex. Ménage bureaux 3x/semaine, le matin dès lundi, Paris 11e…"
                      className="mt-1.5 w-full resize-none rounded-xl border border-[#0a162e]/15 bg-white px-4 py-3 text-[14.5px] font-medium outline-none focus:border-[#0a162e] focus:ring-2 focus:ring-[#ffc62e]/60 placeholder:text-[#0a162e]/35"
                    />
                  </label>
                  <button
                    type="submit"
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a162e] py-4 text-[15.5px] font-extrabold text-white hover:bg-black transition-all"
                  >
                    Envoyer ma demande
                    <Send size={17} className="text-[#ffc62e] group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                  <p className="text-center text-[12px] font-medium text-[#0a162e]/50">
                    En cliquant, votre messagerie s'ouvre avec un e-mail pré-rempli à{" "}
                    <strong>{EMAIL}</strong>. Ou appelez directement le{" "}
                    <a href={PHONE_LINK} className="font-extrabold underline">
                      {PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </form>
              ) : (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100"
                  >
                    <Check size={36} className="text-emerald-700" strokeWidth={3} />
                  </motion.div>
                  <h3 className="mt-5 font-display text-3xl font-black">Demande prête !</h3>
                  <p className="mt-2 max-w-sm text-[14.5px] font-medium text-[#0a162e]/65">
                    Votre messagerie s'est ouverte. Si rien ne s'est ouvert, écrivez-nous à{" "}
                    <strong>{EMAIL}</strong> ou appelez le{" "}
                    <a href={PHONE_LINK} className="font-extrabold underline">
                      {PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                  <div className="mt-6 flex gap-2.5">
                    <a
                      href={mailto}
                      className="rounded-xl bg-[#0a162e] px-5 py-3 text-[14px] font-extrabold text-white"
                    >
                      Rouvrir l'e-mail
                    </a>
                    <button
                      onClick={() => setSent(false)}
                      className="rounded-xl border-2 border-[#0a162e]/15 px-5 py-3 text-[14px] font-extrabold"
                    >
                      Nouvelle demande
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#070f22] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ffc62e] font-display text-lg font-black text-[#0a162e]">
                A
              </div>
              <div className="font-display text-xl font-black">
                ADF <span className="font-sans font-bold text-white/60">Interim</span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/60 font-medium">
              Entreprise de mise à disposition de personnel : femme de ménage, agent d'entretien,
              technicien polonais et ukrainien, plongeur, commis francophone. Un seul tarif : 18
              €/h TTC, charges sociales et assurance incluses.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[13px] font-extrabold text-[#ffc62e]">
              <Banknote size={15} /> 18 €/h TTC — tout compris
            </div>
          </div>
          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-white/40">
              Nos profils
            </div>
            <ul className="mt-4 space-y-2.5 text-[14px] font-semibold text-white/75">
              {["Femme de ménage", "Agent d'entretien", "Technicien PL & UA", "Plongeur", "Commis francophone"].map(
                (t) => (
                  <li key={t}>
                    <a href="#profils" className="hover:text-[#ffc62e] transition-colors">
                      {t}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>
          <div>
            <div className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-white/40">
              Contact direct
            </div>
            <div className="mt-4 space-y-3">
              <a
                href={PHONE_LINK}
                className="flex items-center gap-3 rounded-xl bg-[#ffc62e] px-4 py-3 font-extrabold text-[#0a162e] hover:bg-[#ffdb6b] transition-colors"
              >
                <Phone size={17} strokeWidth={2.5} /> {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 rounded-xl border border-white/15 px-4 py-3 text-[14px] font-bold hover:bg-white/10 transition-colors"
              >
                <Mail size={17} className="text-[#ffc62e]" /> {EMAIL}
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[12.5px] font-medium text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} ADF Interim — Tous droits réservés.</span>
          <span>Personnel déclaré • Charges sociales payées • Assurance incluse</span>
        </div>
      </div>

      {/* mobile sticky call bar */}
      <div className="fixed inset-x-3 bottom-3 z-50 flex gap-2 lg:hidden">
        <a
          href={PHONE_LINK}
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0a162e] border-2 border-[#ffc62e]/60 px-4 py-3.5 text-[15px] font-extrabold text-white shadow-2xl"
        >
          <Phone size={17} className="text-[#ffc62e]" /> {PHONE_DISPLAY}
        </a>
        <a
          href={`mailto:${EMAIL}`}
          className="flex h-[54px] w-[54px] items-center justify-center rounded-2xl bg-[#ffc62e] text-[#0a162e] shadow-2xl"
          aria-label="Email"
        >
          <Mail size={20} strokeWidth={2.5} />
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f7f7f2]">
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <Pricing />
        <Method />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <div className="h-20 lg:hidden" />
    </div>
  );
}

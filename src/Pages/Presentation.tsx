import React, { useEffect, useState } from "react";
import { motion, type Variants, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  X,
  CheckCircle2,
  ExternalLink,
  BarChart3,
  Cpu,
  Building2,
  ShieldCheck,
  Maximize2,
  Share2,
  Check,
  Sparkles,
  FileText,
} from "lucide-react";
import Header from "../LandingPage/Header";
import OxyGlobalFooter from "../LandingPage/Footer";
import PageSeo from "../components/PageSeo";
import { publicRoutes } from "../route-manifest";

type Presentation = {
  id: number;
  subtitle: string;
  title: string;
  description: string;
  points: string[];
  driveLink: string;
  embedLink: string;
  accent: string;
};

type ResourceLink = {
  id: number;
  title: string;
  description: string;
  url: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  gradient: string;
};

const GOOGLE_FORM_LINK = "https://forms.gle/6gUobMinaywetLD3A";

const resourceLinks: ResourceLink[] = [
  {
    id: 1,
    title: "OXY BFS AI Platform",
    description: "Banking, Financial Services & Insurance AI platform.",
    url: "https://www.askoxy.ai/oxybfsai",
    icon: <Building2 size={22} />,
    color: "#2563EB",
    bg: "#EFF6FF",
    gradient: "linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)",
  },
  {
    id: 2,
    title: "Model Banking Demo",
    description: "Interactive FinVibe model banking demo.",
    url: "https://vibecoding-finvibe.vercel.app/",
    icon: <BarChart3 size={22} />,
    color: "#7C3AED",
    bg: "#F5F3FF",
    gradient: "linear-gradient(135deg, #7C3AED 0%, #6d28d9 100%)",
  },
  {
    id: 3,
    title: "RBI AI Store",
    description: "RBI Master Directions AI Store for compliance use cases.",
    url: "https://www.askoxy.ai/ai-store/rbi-master-directions-ai-store",
    icon: <ShieldCheck size={22} />,
    color: "#059669",
    bg: "#ECFDF5",
    gradient: "linear-gradient(135deg, #059669 0%, #047857 100%)",
  },
  {
    id: 4,
    title: "BFS AI Use Case Engine",
    description: "30+ AI use cases for BFSI innovation and automation.",
    url: "https://www.askoxy.ai/use-case-engine",
    icon: <Cpu size={22} />,
    color: "#DC2626",
    bg: "#FEF2F2",
    gradient: "linear-gradient(135deg, #DC2626 0%, #b91c1c 100%)",
  },
];

const presentations: Presentation[] = [
  {
    id: 1,
    subtitle: "OXYGLOBAL.TECH",
    title: "Corporate Presentation",
    description:
      "Explore our business ecosystem, vision, and growth model across People, Platforms, Products, and Capital.",
    points: [
      "Company overview and ecosystem",
      "Technology platforms and business model",
      "Strategic growth and partnerships",
    ],
    driveLink:
      "https://drive.google.com/file/d/1UNzJ06s-4WWZWeV5heFIxQC-12Twf-lf/view?usp=drive_link",
    embedLink:
      "https://drive.google.com/file/d/1UNzJ06s-4WWZWeV5heFIxQC-12Twf-lf/preview",
    accent: "#2563EB",
  },
  {
    id: 2,
    subtitle: "OXYGLOBAL.TECH",
    title: "4P Ecosystem Partnership Model",
    description:
      "A powerful ecosystem built around People, Platforms, Products, and caPital to support scalable global technology growth.",
    points: [
      "People, Platforms, Products, and caPital model",
      "100+ technical professionals and 6+ technology platforms",
      "AI, fintech, blockchain, marketplace, and startup ecosystem",
    ],
    driveLink:
      "https://drive.google.com/file/d/19VNXBmd7fB592sFVOxkszamclXPvQJCl/view",
    embedLink:
      "https://drive.google.com/file/d/19VNXBmd7fB592sFVOxkszamclXPvQJCl/preview",
    accent: "#7C3AED",
  },
  {
    id: 3,
    subtitle: "OXY BFSAI",
    title: "Vibe Code & Responsible AI Platform",
    description:
      "A regulation-native AI platform for Banking, Financial Services, and Insurance, focused on compliance, governance, and AI application generation.",
    points: [
      "FinVibe for banking and InsurVibe for insurance",
      "RBI and IRDAI compliance-focused AI platform",
      "Responsible AI pipeline for full-stack application generation",
    ],
    driveLink:
      "https://drive.google.com/file/d/1PiAG9nKpgL2VPB7yuZT2AOSHrbCfdNQA/view?usp=sharing",
    embedLink:
      "https://drive.google.com/file/d/1PiAG9nKpgL2VPB7yuZT2AOSHrbCfdNQA/preview",
    accent: "#059669",
  },
  {
    id: 4,
    subtitle: "AI Leadership Initiative · Central",
    title: "Mission Million AI Cofounders",
    description:
      "A national-level AI leadership initiative empowering future AI cofounders, innovators, and entrepreneurs across India.",
    points: [
      "Central AI cofounder mission",
      "Nationwide innovation ecosystem",
      "AI startup and founder leadership opportunities",
    ],
    driveLink:
      "https://drive.google.com/file/d/1wOp_3mr9LHEWsL7BIjR9de0WIgrH9dYE/view?usp=drive_link",
    embedLink:
      "https://drive.google.com/file/d/1wOp_3mr9LHEWsL7BIjR9de0WIgrH9dYE/preview",
    accent: "#DC2626",
  },
  {
    id: 5,
    subtitle: "AI Leadership Initiative · Telangana",
    title: "Mission Million AI Cofounders — Telangana",
    description:
      "A Telangana State focused AI initiative to create AI innovators, startup founders, and future technology leaders.",
    points: [
      "Telangana AI cofounder ecosystem",
      "Startup and innovation opportunities",
      "Future AI leadership development",
    ],
    driveLink:
      "https://drive.google.com/file/d/1GwHiY2TnpZ5kp6b3XVX9MEAhZRT47Swb/view?usp=sharing",
    embedLink:
      "https://drive.google.com/file/d/1GwHiY2TnpZ5kp6b3XVX9MEAhZRT47Swb/preview",
    accent: "#D97706",
  },
];

const firstPresentations = presentations.slice(0, 3);
const missionMillionPresentations = presentations.slice(3);

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -44 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 44 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const itemFade: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const backdropV: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const modalV: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: 24,
    scale: 0.97,
    transition: { duration: 0.2 },
  },
};

const GlossyCard: React.FC<{ link: ResourceLink }> = ({ link }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -10, y: dx * 10 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      variants={itemFade}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: hovered ? 1.04 : 1,
        z: hovered ? 20 : 0,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ transformStyle: "preserve-3d", perspective: 800 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/60 bg-white shadow-md"
    >
      <div
        className="relative flex h-[88px] w-full items-center px-5"
        style={{ background: link.gradient }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 100%)",
          }}
        />

        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-white shadow-inner backdrop-blur-sm">
          {link.icon}
        </div>

        <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-200 group-hover:bg-white/30">
          <ArrowUpRight size={14} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 py-4">
        <h4 className="text-sm font-bold leading-snug text-[#111827]">
          {link.title}
        </h4>

        <p className="mt-1.5 text-xs leading-5 text-[#6B7280]">
          {link.description}
        </p>

        <div
          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold"
          style={{ color: link.color }}
        >
          Visit platform
          <ArrowUpRight
            size={12}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] rounded-b-2xl opacity-60"
        style={{ background: link.gradient }}
      />
    </motion.a>
  );
};

const PresentationCard: React.FC<{
  item: Presentation;
  index: number;
  total: number;
  onDownload: (item: Presentation) => void;
  onPreview: (item: Presentation) => void;
}> = ({ item, index, total, onDownload, onPreview }) => {
  const reverse = index % 2 === 1;
  const imgVar = reverse ? fadeRight : fadeLeft;
  const txtVar = reverse ? fadeLeft : fadeRight;
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: item.title,
          text: item.description,
          url: item.driveLink,
        });
        return;
      }
      await navigator.clipboard.writeText(item.driveLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  return (
    <motion.div
      key={item.id}
      id={`presentation-${item.id}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={stagger}
      className="scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-14"
    >
      <motion.div variants={imgVar} className={reverse ? "lg:order-2" : ""}>
        <div className="overflow-hidden rounded-[22px] bg-white shadow-xl ring-1 ring-gray-200/90">
          <div className="h-1.5 w-full" style={{ backgroundColor: item.accent }} />

          {/* Clean top bar above iframe so Drive controls at the bottom remain unobstructed */}
          <div className="flex items-center justify-between gap-3 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5 sm:px-5">
            <div className="min-w-0">
              <p
                className="truncate text-[10px] font-bold uppercase tracking-[0.18em]"
                style={{ color: item.accent }}
              >
                {item.subtitle}
              </p>
              <h3 className="truncate text-xs font-bold text-[#0A0F1E] sm:text-sm">
                {item.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onPreview(item)}
              aria-label={`Expand ${item.title} preview`}
              title="Fullscreen preview"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-gray-700 shadow-xs transition-colors hover:border-gray-300 hover:bg-gray-100"
            >
              <Maximize2 size={13} />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>

          <div
            className="relative bg-gray-100"
            style={{ height: "clamp(240px, 36vw, 410px)" }}
          >
            {!iframeLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-gray-50 to-gray-100 text-gray-400">
                <FileText size={28} className="animate-pulse" />
                <span className="text-xs font-medium">Loading presentation...</span>
              </div>
            )}

            <iframe
              src={item.embedLink}
              title={item.title}
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
              className="h-full w-full border-0"
              allow="autoplay"
            />
          </div>
        </div>
      </motion.div>

      <motion.div variants={stagger} className={reverse ? "lg:order-1" : ""}>
        <motion.div
          variants={txtVar}
          className="mb-3 flex flex-wrap items-center gap-2.5"
        >
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]"
            style={{
              backgroundColor: item.accent + "14",
              color: item.accent,
            }}
          >
            {item.subtitle}
          </span>
          <span className="text-xs font-semibold text-gray-400">
            Deck {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </motion.div>

        <motion.h2
          variants={txtVar}
          className="text-2xl font-extrabold leading-tight tracking-tight text-[#0A0F1E] sm:text-3xl"
        >
          {item.title}
        </motion.h2>

        <motion.p
          variants={txtVar}
          className="mt-3.5 text-sm leading-7 text-[#4B5563] sm:text-[15px]"
        >
          {item.description}
        </motion.p>

        <motion.ul variants={stagger} className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
          {item.points.map((point, i) => (
            <motion.li
              key={i}
              variants={itemFade}
              className="flex items-start gap-3"
            >
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: item.accent + "18" }}
              >
                <CheckCircle2 size={13} style={{ color: item.accent }} />
              </span>

              <span className="text-sm leading-6 text-[#374151]">{point}</span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div variants={itemFade} className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <motion.a
            href={item.driveLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0A0F1E] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#0A0F1E] transition-colors hover:bg-[#0A0F1E] hover:text-white sm:w-auto"
          >
            <ExternalLink size={15} />
            Open Presentation
          </motion.a>

          <motion.button
            type="button"
            onClick={() => onDownload(item)}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            style={{ backgroundColor: item.accent }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-opacity hover:opacity-90 sm:w-auto"
          >
            <Download size={15} />
            Download PDF
          </motion.button>

          <motion.button
            type="button"
            onClick={handleShare}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            aria-label={`Copy link for ${item.title}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100 sm:w-auto"
          >
            {copied ? (
              <>
                <Check size={15} className="text-[#059669]" />
                <span className="text-[#059669]">Link Copied</span>
              </>
            ) : (
              <>
                <Share2 size={15} />
                <span>Share</span>
              </>
            )}
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const OurUniquePlatforms: React.FC = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={stagger}
      className="rounded-[32px] bg-[#F8FAFC] px-5 py-14 sm:px-8 lg:px-10"
    >
      <motion.div variants={fadeUp} className="mb-10 text-center">

        <h2 className="mt-4 text-3xl font-extrabold text-[#0A0F1E] sm:text-4xl">
          Our Unique Platforms
        </h2>

        <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-[#6B7280] sm:text-base">
          Explore AI platforms, banking solutions, compliance tools, and digital
          ecosystems built to drive growth, automation, and innovation.
        </p>
      </motion.div>

      <div
        style={{ perspective: "1200px" }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {resourceLinks.map((link) => (
          <GlossyCard key={link.id} link={link} />
        ))}
      </div>
    </motion.div>
  );
};

const PresentationsSection: React.FC = () => {
  const [downloadPresentation, setDownloadPresentation] =
    useState<Presentation | null>(null);
  const [previewPresentation, setPreviewPresentation] =
    useState<Presentation | null>(null);
  const [isFormOpened, setIsFormOpened] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const hasModal = Boolean(downloadPresentation || previewPresentation);
    document.body.style.overflow = hasModal ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [downloadPresentation, previewPresentation]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDownloadPresentation(null);
        setPreviewPresentation(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const getDirectDownloadLink = (driveLink: string) => {
    const match = driveLink.match(/\/d\/([^/]+)/);
    const fileId = match ? match[1] : "";
    return fileId
      ? `https://drive.google.com/uc?export=download&id=${fileId}`
      : driveLink;
  };

  const handleOpenForm = () => {
    window.open(GOOGLE_FORM_LINK, "_blank", "noopener,noreferrer");
    setIsFormOpened(true);
  };

  const handleDownload = () => {
    if (!downloadPresentation?.driveLink) return;

    const url = getDirectDownloadLink(downloadPresentation.driveLink);
    const a = document.createElement("a");
    a.href = url;
    a.setAttribute("download", `${downloadPresentation.title}.pdf`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setDownloadStarted(true);
  };

  const openDownloadModal = (item: Presentation) => {
    setPreviewPresentation(null);
    setDownloadPresentation(item);
    setIsFormOpened(false);
    setDownloadStarted(false);
  };

  const quickNavItems = [
    { label: "Corporate Deck", id: "presentation-1" },
    { label: "4P Ecosystem", id: "presentation-2" },
    { label: "OXY BFSAI", id: "presentation-3" },
    { label: "Unique Platforms", id: "unique-platforms" },
    { label: "Mission Million AI", id: "presentation-4" },
  ];

  return (
    <>
      <PageSeo route={publicRoutes.corporatePresentations} />
      <Header />

      <main className="w-full bg-white">
        <section className="bg-gradient-to-b from-[#F4F7FC] to-white px-4 pb-8 pt-24 sm:px-6 sm:pb-10 sm:pt-28 lg:pt-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              variants={fadeUp}
              className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#2f5faa]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2f5faa] shadow-xs"
            >
              <Sparkles size={14} />
              <span>Corporate & Initiative Presentations</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-3xl font-extrabold leading-tight tracking-tight text-[#2f5faa] sm:text-4xl lg:text-5xl"
            >
              Explore Our Presentations
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6B7280] sm:text-base"
            >
              Deep dives into our ecosystem, AI platforms, BFSI innovation, and
              the Mission Million AI Cofounders initiative.
            </motion.p>

            {/* Quick Jump Pills */}
            <motion.nav
              variants={fadeUp}
              aria-label="Presentation quick navigation"
              className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            >
              {quickNavItems.map((nav) => (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => scrollToSection(nav.id)}
                  className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2f5faa]/40 hover:text-[#2f5faa] sm:px-4 sm:py-2 sm:text-xs"
                >
                  {nav.label}
                </button>
              ))}
            </motion.nav>
          </motion.div>
        </section>

        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
          <div className="space-y-16 sm:space-y-20 lg:space-y-24">
            {firstPresentations.map((item, index) => (
              <PresentationCard
                key={item.id}
                item={item}
                index={index}
                total={presentations.length}
                onDownload={openDownloadModal}
                onPreview={setPreviewPresentation}
              />
            ))}

            <div id="unique-platforms" className="scroll-mt-28">
              <OurUniquePlatforms />
            </div>

            {missionMillionPresentations.map((item, index) => (
              <PresentationCard
                key={item.id}
                item={item}
                index={index + firstPresentations.length}
                total={presentations.length}
                onDownload={openDownloadModal}
                onPreview={setPreviewPresentation}
              />
            ))}
          </div>
        </div>
      </main>

      <OxyGlobalFooter />

      <AnimatePresence>
        {downloadPresentation && (
          <motion.div
            variants={backdropV}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[9999] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setDownloadPresentation(null)}
          >
            <motion.div
              variants={modalV}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[430px] overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]"
            >
              <div className="mx-auto mt-3 h-1 w-10 rounded-full bg-gray-200 sm:hidden" />

              <div className="flex items-start justify-between px-6 pb-3 pt-6">
                <div>
                  <p
                    className="mb-1 text-[11px] font-bold uppercase tracking-widest"
                    style={{ color: downloadPresentation.accent }}
                  >
                    Download PDF
                  </p>

                  <h3 className="text-lg font-extrabold leading-snug text-[#0A0F1E]">
                    {downloadPresentation.title}
                  </h3>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => setDownloadPresentation(null)}
                  className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200"
                  aria-label="Close"
                >
                  <X size={17} />
                </motion.button>
              </div>

              <div className="px-6 pb-[calc(24px+env(safe-area-inset-bottom))] sm:pb-6">
                <p className="text-sm leading-6 text-[#6B7280]">
                  Complete the short Google Form first — the download unlocks
                  right after.
                </p>

                <div
                  className={`mt-4 flex items-center gap-4 rounded-2xl border p-4 transition-all duration-300 ${
                    isFormOpened
                      ? "border-[#059669] bg-[#F0FDF4]"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 ${
                      isFormOpened
                        ? "bg-[#059669] text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {isFormOpened ? <CheckCircle2 size={17} /> : "1"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#111827]">
                      Fill the Google Form
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      Quick registration · 30 sec
                    </p>
                  </div>

                  {!isFormOpened && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleOpenForm}
                      className="shrink-0 rounded-xl bg-[#0A0F1E] px-4 py-2 text-xs font-semibold text-white hover:opacity-80"
                    >
                      Open Form
                    </motion.button>
                  )}
                </div>

                <div
                  className={`mt-3 flex items-center gap-4 rounded-2xl border p-4 transition-all duration-300 ${
                    isFormOpened
                      ? "border-[#2563EB] bg-[#EFF6FF]"
                      : "border-gray-100 bg-gray-50 opacity-40"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 ${
                      isFormOpened
                        ? "bg-[#2563EB] text-white"
                        : "bg-gray-200 text-gray-400"
                    }`}
                  >
                    {isFormOpened ? <Download size={15} /> : "2"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[#111827]">
                      Download PDF
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      {downloadStarted
                        ? "Download started — check your browser downloads"
                        : "Full presentation file"}
                    </p>
                  </div>

                  {isFormOpened && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDownload}
                      style={{ backgroundColor: downloadPresentation.accent }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white shadow-md"
                    >
                      <Download size={13} />
                      {downloadStarted ? "Download Again" : "Download"}
                    </motion.button>
                  )}
                </div>

                <p className="mt-5 text-center text-xs text-[#9CA3AF]">
                  Thank you for your interest in OXYGLOBAL.TECH
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULLSCREEN PREVIEW MODAL */}
      <AnimatePresence>
        {previewPresentation && (
          <motion.div
            variants={backdropV}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setPreviewPresentation(null)}
          >
            <motion.div
              variants={modalV}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p
                    className="text-[10px] font-bold uppercase tracking-[0.18em]"
                    style={{ color: previewPresentation.accent }}
                  >
                    {previewPresentation.subtitle}
                  </p>
                  <h3 className="truncate text-sm font-extrabold text-[#0A0F1E] sm:text-base">
                    {previewPresentation.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={previewPresentation.driveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <ExternalLink size={13} />
                    <span className="hidden sm:inline">Open in Drive</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => openDownloadModal(previewPresentation)}
                    style={{ backgroundColor: previewPresentation.accent }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white shadow-xs hover:opacity-90"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Download PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewPresentation(null)}
                    aria-label="Close preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-gray-100">
                <iframe
                  src={previewPresentation.embedLink}
                  title={`${previewPresentation.title} fullscreen preview`}
                  className="h-full w-full border-0"
                  allow="autoplay"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PresentationsSection;
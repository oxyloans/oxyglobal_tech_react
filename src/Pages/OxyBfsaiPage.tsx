import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  ShieldCheck,
  Building2,
  Bot,
  Globe2,
  CheckCircle2,
  Download,
  Share2,
  Check,
  FileText,
} from "lucide-react";
import Header from "../LandingPage/Header";
import OxyGlobalFooter from "../LandingPage/Footer";
import PageSeo from "../components/PageSeo";
import { publicRoutes } from "../route-manifest";

const OxyBfsaiPage: React.FC = () => {
  const [openPreview, setOpenPreview] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const driveLink =
    "https://drive.google.com/file/d/1PiAG9nKpgL2VPB7yuZT2AOSHrbCfdNQA/view?usp=sharing";
  const embedLink =
    "https://drive.google.com/file/d/1PiAG9nKpgL2VPB7yuZT2AOSHrbCfdNQA/preview";
  const downloadLink =
    "https://drive.google.com/uc?export=download&id=1PiAG9nKpgL2VPB7yuZT2AOSHrbCfdNQA";

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    document.body.style.overflow = openPreview ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openPreview]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPreview(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleOpenPreview = () => {
    setIframeLoaded(false);
    setOpenPreview(true);
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "OXY BFSAI — Vibe Code & Responsible AI Platform for BFSI",
          url: driveLink,
        });
        return;
      }
      await navigator.clipboard.writeText(driveLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore user-cancelled share sheet
    }
  };

  const points = [
    "India’s regulation-native Generative AI Vibe Code platform for BFSI.",
    "FinVibe for banking and InsurVibe for insurance application generation.",
    "RBI and IRDAI compliance-focused AI platform with responsible AI principles.",
    "Generates full-stack applications using AI pipeline, agents, and compliance intelligence.",
  ];

  const cards = [
    {
      icon: ShieldCheck,
      title: "Governance",
      text: "Built for regulated BFSI workflows with governance-first system design.",
    },
    {
      icon: Building2,
      title: "Banking + Insurance",
      text: "Supports banking, NBFC, insurance, brokerage, and compliance-heavy entities.",
    },
    {
      icon: Bot,
      title: "AI Generation",
      text: "Planning, tech stack, use cases, compliance, backend, frontend, and test case generation.",
    },
    {
      icon: Globe2,
      title: "Global Expansion",
      text: "India live with RBI + IRDAI focus, with UK and US expansion direction.",
    },
  ];

  return (
    <>
      <PageSeo route={publicRoutes.oxyBfsai} />
      <Header />

      <main className="min-h-screen bg-white pt-20 sm:pt-24">
        <section className="px-4 py-8 sm:px-6 sm:py-12 md:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="order-1"
            >
              <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_20px_55px_rgba(15,23,42,0.12)]">
                <div className="relative h-[280px] bg-slate-50/50 p-3 sm:h-[360px] sm:p-4 lg:h-[400px]">
                  <img
                    src="https://i.ibb.co/DHTFSHgG/45.png"
                    alt="OXY BFSAI preview"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-contain"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06245a]/80 via-transparent to-transparent" />

                  <button
                    type="button"
                    onClick={handleOpenPreview}
                    className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#0b3f85] shadow-lg transition hover:-translate-y-0.5 sm:bottom-5 sm:left-5 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    View Presentation <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="order-2"
            >
              <span className="inline-flex items-center rounded-full bg-[#18a8d8]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#0a84ad]">
                OXY BFSAI
              </span>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#0a2f63] sm:text-4xl lg:text-5xl">
                Vibe Code & Responsible AI Platform for BFSI
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8">
                OXY BFSAI is built for Banking, Financial Services, and Insurance
                teams that need AI-powered application generation with compliance,
                governance, risk, and regulatory intelligence.
              </p>

              <div className="mt-6 space-y-3.5 sm:mt-7 sm:space-y-4">
                {points.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e8f8fd] text-[#0a84ad]">
                      <CheckCircle2 size={14} />
                    </span>
                    <p className="text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={handleOpenPreview}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0a2f63] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#082852] sm:w-auto"
                >
                  Open OXY BFSAI Deck
                </button>

                <a
                  href={downloadLink}
                  download="OXY_BFSAI_Presentation.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0a84ad] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#086f92] sm:w-auto"
                >
                  <Download size={16} />
                  Download PDF
                </a>

                <a
                  href={driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0a2f63]/20 px-6 py-3 text-sm font-bold text-[#0a2f63] transition hover:bg-slate-50 sm:w-auto"
                >
                  <ExternalLink size={15} />
                  Open in Drive
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share OXY BFSAI presentation"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:w-auto"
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
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="px-4 pb-16 pt-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-extrabold text-[#0a2f63] sm:text-3xl">
                Built for Regulated BFSI Innovation
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                Governance-first AI architecture designed for banking, NBFCs,
                insurance, and compliance-critical enterprises.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {cards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:border-[#18a8d8]/40 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e8f8fd] text-[#0a84ad] transition-transform duration-200 group-hover:scale-105">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-[#0a2f63]">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-6 text-slate-600">{card.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <OxyGlobalFooter />

      <AnimatePresence>
        {openPreview && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-2 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenPreview(false)}
          >
            <motion.div
              className="relative flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <h3 className="truncate font-bold text-[#0a2f63]">
                    OXY BFSAI Presentation
                  </h3>
                  <p className="text-xs text-slate-500">Full presentation preview</p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={driveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <ExternalLink size={13} />
                    <span className="hidden sm:inline">Open in Drive</span>
                  </a>

                  <a
                    href={downloadLink}
                    download="OXY_BFSAI_Presentation.pdf"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a2f63] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#082852]"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Download PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setOpenPreview(false)}
                    aria-label="Close presentation preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-slate-50">
                {!iframeLoaded && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-400">
                    <FileText size={28} className="animate-pulse" />
                    <span className="text-xs font-medium">Loading presentation...</span>
                  </div>
                )}
                <iframe
                  src={embedLink}
                  title="OXY BFSAI Presentation"
                  onLoad={() => setIframeLoaded(true)}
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

export default OxyBfsaiPage;
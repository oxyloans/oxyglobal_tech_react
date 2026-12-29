import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Users,
  Layers,
  PackageCheck,
  Landmark,
  Download,
  Share2,
  Check,
  FileText,
} from "lucide-react";
import Header from "../LandingPage/Header";
import OxyGlobalFooter from "../LandingPage/Footer";
import PageSeo from "../components/PageSeo";
import { publicRoutes } from "../route-manifest";

const OxyGlobal4PPage: React.FC = () => {
  const [openPreview, setOpenPreview] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const driveLink =
    "https://drive.google.com/file/d/1cbt9JCH8MMf7yFcy2ppANx3-cg6aLWhd/view";
  const embedLink =
    "https://drive.google.com/file/d/1cbt9JCH8MMf7yFcy2ppANx3-cg6aLWhd/preview";
  const downloadLink =
    "https://drive.google.com/uc?export=download&id=1cbt9JCH8MMf7yFcy2ppANx3-cg6aLWhd";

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
          title: "OXYGLOBAL.TECH — 4P Ecosystem Partnership Model",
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

  const pillars = [
    {
      icon: Users,
      title: "People",
      color: "#c2410c",
      text: "100+ technical professionals across AI, Java, React JS, BFSI, e-commerce, and fractional ownership.",
    },
    {
      icon: Layers,
      title: "Platforms",
      color: "#22a35a",
      text: "OxyLoans, ASKOXY.AI, OxyBricks, Bharat AI Store, and OxyGold.AI ecosystem platforms.",
    },
    {
      icon: PackageCheck,
      title: "Products",
      color: "#2f5faa",
      text: "AI agents, fintech products, blockchain solutions, voice assistant, study abroad, and AI video generation.",
    },
    {
      icon: Landmark,
      title: "caPital",
      color: "#374151",
      text: "Strategic capital support for product companies, startups, IP creation, and co-innovation.",
    },
  ];

  return (
    <>
      <PageSeo route={publicRoutes.oxy4pEcosystem} />
      <Header />

      <main className="min-h-screen bg-white pt-20 sm:pt-24">
        <section className="px-4 py-8 sm:px-6 sm:py-12 md:px-8 lg:px-12 xl:px-16">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="overflow-hidden rounded-[22px] border border-slate-200 bg-white shadow-[0_20px_55px_rgba(15,23,42,0.12)]">
                <div className="relative h-[280px] bg-slate-50/50 p-3 sm:h-[400px] sm:p-4 lg:h-[500px]">
                  <img
                    src="https://i.ibb.co/RTcv10T9/Chat-GPT-Image-May-12-2026-12-20-44-PM.png"
                    alt="OXYGLOBAL.TECH 4P Ecosystem"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full object-contain"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082f63]/80 via-transparent to-transparent" />

                  <button
                    type="button"
                    onClick={handleOpenPreview}
                    className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#0b3f85] shadow-lg transition hover:-translate-y-0.5 sm:bottom-5 sm:left-5 sm:px-5 sm:py-3 sm:text-sm"
                  >
                    View 4P Ecosystem <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center rounded-full bg-[#22a35a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#1a8749]">
                OXYGLOBAL.TECH
              </span>

              <h1 className="mt-4 text-3xl font-extrabold leading-tight text-[#0b3f85] sm:text-4xl lg:text-5xl">
                4P Ecosystem Partnership Model
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:mt-5 sm:text-base sm:leading-8">
                OXYGLOBAL.TECH is built around People, Platforms, Products, and
                caPital. The ecosystem connects technology talent, scalable
                platforms, AI-driven products, and strategic capital for global
                business growth.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3.5 sm:mt-7 sm:gap-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="text-xl font-extrabold text-[#0b3f85] sm:text-2xl">
                    15+ Years
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                    Delivering technology solutions
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="text-xl font-extrabold text-[#22a35a] sm:text-2xl">
                    ₹2000+ Cr
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                    Cumulative platform turnover
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <button
                  type="button"
                  onClick={handleOpenPreview}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0b3f85] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#09346d] sm:w-auto"
                >
                  Open 4P Deck
                </button>

                <a
                  href={downloadLink}
                  download="OXY_GLOBAL_4P_Ecosystem.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#22a35a] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#1c894b] sm:w-auto"
                >
                  <Download size={16} />
                  Download PDF
                </a>

                <a
                  href={driveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#0b3f85]/20 px-6 py-3 text-sm font-bold text-[#0b3f85] transition hover:bg-slate-50 sm:w-auto"
                >
                  <ExternalLink size={15} />
                  Open in Drive
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-label="Share 4P Ecosystem presentation"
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
              <h2 className="text-2xl font-extrabold text-[#0b3f85] sm:text-3xl">
                Our 4P Growth Pillars
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                A partnership model designed to combine talent, infrastructure,
                innovation, and capital into one scalable global ecosystem.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                    className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_14px_35px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)]"
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ backgroundColor: item.color }}
                    />

                    <div
                      className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-200 group-hover:scale-105"
                      style={{ backgroundColor: item.color }}
                    >
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-slate-600">
                      {item.text}
                    </p>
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
                  <h3 className="truncate font-bold text-[#0b3f85]">
                    OXYGLOBAL.TECH 4P Ecosystem
                  </h3>
                  <p className="text-xs text-slate-500">
                    Full presentation preview
                  </p>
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
                    download="OXY_GLOBAL_4P_Ecosystem.pdf"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0b3f85] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#09346d]"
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
                  title="OXYGLOBAL.TECH 4P Ecosystem"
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

export default OxyGlobal4PPage;
"use client";

import Link from "next/link";
import { useState } from "react";
import styles from "./credential.module.css";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Shield, FileText, Brain, Link2, ArrowRight } from "lucide-react";

// SHA-256 of the exact UTF-8 strings shown on the sample, without newlines.
const samples = [
  ["Degree 2026", "dee510290f62e9b53e227199d24c46c349da9c154344482a6af35d00fa8924b4"],
  ["Degree 2025", "662bd2b19159d03992efc8539020c49550390f58b528ec5c85369a2b1bccc42b"],
];

function FingerprintDemo() {
  const [changed, setChanged] = useState(false);
  const [label, hash] = samples[Number(changed)];
  return (
    <div className={styles.demo} data-changed={changed}>
      <div className={styles.stage} aria-hidden="true"
        onPointerMove={event => {
          if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          const el = event.currentTarget;
          const box = el.getBoundingClientRect();
          el.style.setProperty("--yaw", ((event.clientX - box.left) / box.width - .5) * 26 + "deg");
          el.style.setProperty("--pitch", (.5 - (event.clientY - box.top) / box.height) * 20 + "deg");
        }}
        onPointerLeave={event => {
          event.currentTarget.style.removeProperty("--yaw");
          event.currentTarget.style.removeProperty("--pitch");
        }}>
        <div className={styles.model}>
          <div className={styles.glass} />
          <div className={styles.paper}>
            <span>EDUCHAIN &nbsp; / &nbsp; SAMPLE</span>
            <strong>{label}</strong>
            <i /><i />
            <div className={styles.medal}><Award size={34} /></div>
            <div key={label} className={styles.laser} />
          </div>
        </div>
      </div>
      <div className={styles.reader}>
        <div aria-live="polite" aria-atomic="true">
          <p>SHA-256 of “{label}”</p>
          <code key={hash}>{hash}</code>
        </div>
        <button type="button" onClick={() => setChanged(value => !value)}>
          {changed ? "Restore 2026" : "Change 2026 to 2025"} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const reduced = useReducedMotion();
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/40 to-indigo-900 text-white relative overflow-hidden">
      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -top-40 -left-32 h-80 w-80 rounded-full bg-purple-600 blur-3xl" />
        <div className="absolute -bottom-40 -right-10 h-96 w-96 rounded-full bg-indigo-600 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="text-2xl font-black tracking-tight">
          <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            EduChain
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <Link href="/upload" className="hover:text-white">
            Upload
          </Link>
          <Link href="/verify" className="hover:text-white">
            Verify
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 pb-12 pt-10 lg:flex-row lg:items-center md:px-12 md:pt-10">
        {/* Left */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center lg:text-left"
        >
          <p className="mb-4 inline-flex items-center rounded-full bg-white/5 px-4 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/15 backdrop-blur">
            Blockchain · IPFS · NLP
          </p>
          <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Academic credentials,
            <span className="block bg-gradient-to-r from-indigo-300 via-purple-300 to-sky-300 bg-clip-text text-transparent">
              easy to verify.
            </span>
          </h1>
          <p className="mb-8 max-w-xl text-base text-slate-300 md:text-lg">
            Prepare academic PDFs, generate document fingerprints, and check records against a configured Ethereum registry.
          </p>

          <div className="mb-10 flex flex-col items-center gap-4 sm:flex-row sm:items-stretch sm:flex-wrap sm:justify-center lg:justify-start">
            <Link href="/upload">
              <button className="group inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-3 text-sm font-semibold text-white shadow-2xl shadow-indigo-500/40 transition hover:from-indigo-400 hover:to-purple-500 sm:w-auto">
                <FileText className="mr-2 h-5 w-5" />
                Upload certificate
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Link>
            <Link href="/verify">
              <button className="inline-flex w-full items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3 text-sm font-semibold text-slate-100 backdrop-blur hover:bg-white/10 sm:w-auto">
                <Shield className="mr-2 h-5 w-5" />
                Verify credential
              </button>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Sepolia-compatible registry
            </div>
            <div>Document field extraction</div>
            <div>Wallet-authorized registration</div>
          </div>
        </motion.div>

        <FingerprintDemo />
      </section>
      <section aria-label="Features" className="relative mx-auto max-w-6xl px-6 pb-14 md:px-12">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {[
            {
              icon: Shield,
              title: "Document fingerprint",
              desc: "Compare exact document hashes with a registered record.",
            },
            {
              icon: Brain,
              title: "Document processing",
              desc: "Extract labelled fields from text-based PDFs.",
            },
            {
              icon: FileText,
              title: "IPFS references",
              desc: "Register an independently secured document CID; no automatic public upload.",
            },
            {
              icon: Link2,
              title: "One-click verify",
              desc: "Check registration and revocation status when the registry is configured.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 * i }}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left backdrop-blur-sm"
            >
              <item.icon className="mb-3 h-6 w-6 text-indigo-300" />
              <h3 className="mb-1 text-sm font-semibold text-white">{item.title}</h3>
              <p className="text-xs text-slate-300">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </main>
  );
}

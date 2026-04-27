"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Live micro-animations",
    text: "Every block reacts to motion and reveal timing, creating a premium product feel.",
  },
  {
    title: "Next.js performance",
    text: "A lightweight structure and modern stack keep the experience smooth on mobile too.",
  },
  {
    title: "Flexible architecture",
    text: "The site is ready to scale into a blog, portfolio, store, or SaaS landing page.",
  },
];

const stats = [
  { value: "99.9%", label: "Rendering smoothness" },
  { value: "3x", label: "Faster idea launches" },
  { value: "24/7", label: "Premium appearance" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="aurora-bg" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.2),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(217,70,239,0.2),transparent_30%),radial-gradient(circle_at_40%_80%,rgba(34,197,94,0.2),transparent_35%)]" />

      <section className="relative mx-auto flex w-full max-w-6xl flex-col px-6 pb-14 pt-12 md:px-10 md:pt-16">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass-panel mb-14 flex items-center justify-between rounded-full px-5 py-3"
        >
          <p className="text-sm font-semibold tracking-[0.2em] text-sky-200">
            AURORA SITE
          </p>
          <button className="rounded-full bg-sky-400/20 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-sky-100 transition hover:bg-sky-300/30">
            Contact
          </button>
        </motion.nav>

        <div className="grid items-center gap-10 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.9 }}
          >
            <p className="mb-4 inline-block rounded-full border border-sky-300/30 px-4 py-1 text-xs tracking-[0.18em] text-sky-100/80">
              NEXT.JS + JAVASCRIPT
            </p>
            <h1 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
              A very beautiful
              <span className="block gradient-text">animated website</span>
              for the next generation
            </h1>
            <p className="mt-5 max-w-xl text-base text-slate-300/90 sm:text-lg">
              A striking landing page with rich visuals, smooth transitions, and
              fully responsive layouts. Ready as a foundation for your brand.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="rounded-full bg-sky-400 px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-sky-300">
                Get Started
              </button>
              <button className="rounded-full border border-white/25 px-6 py-3 font-semibold text-white/90 transition hover:border-white/60 hover:bg-white/10">
                Demo
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="glass-panel relative rounded-3xl p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-slate-300">Brand emotion panel</p>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_18px_#34d399]" />
              </div>
              <div className="space-y-3">
                {["Design", "Animation", "Speed"].map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "100%", opacity: 1 }}
                    transition={{ delay: 0.4 + idx * 0.22, duration: 0.6 }}
                    className="relative overflow-hidden rounded-xl bg-slate-800/70 px-4 py-3"
                  >
                    <span className="relative z-10 text-sm text-slate-200">
                      {item}
                    </span>
                    <motion.div
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{
                        repeat: Infinity,
                        duration: 2.8,
                        ease: "linear",
                        delay: idx * 0.2,
                      }}
                      className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative mx-auto grid w-full max-w-6xl gap-5 px-6 py-10 md:grid-cols-3 md:px-10">
        {features.map((feature, idx) => (
          <motion.article
            key={feature.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: idx * 0.15 }}
            className="glass-panel rounded-2xl p-6"
          >
            <h3 className="mb-3 text-xl font-bold">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-slate-300/95">
              {feature.text}
            </p>
          </motion.article>
        ))}
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 py-10 md:px-10">
        <div className="grid gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-6 md:grid-cols-3">
          {stats.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.18 }}
              className="rounded-2xl border border-white/10 bg-slate-900/40 p-6"
            >
              <p className="text-4xl font-black text-sky-300">{item.value}</p>
              <p className="mt-2 text-sm uppercase tracking-[0.16em] text-slate-300/80">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-6xl px-6 py-16 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel rounded-3xl p-8 text-center md:p-12"
        >
          <h2 className="text-3xl font-black sm:text-4xl">
            Ready to launch in minutes
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-300">
            You now have a complete foundation of a beautiful animated website
            built with Next.js. Just add your content, brand colors, and
            production data.
          </p>
          <button className="mt-7 rounded-full bg-white px-7 py-3 font-semibold text-slate-900 transition hover:scale-[1.03]">
            Launch Project
          </button>
        </motion.div>
      </section>
    </main>
  );
}

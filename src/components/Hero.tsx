import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-porcelain pt-36 pb-28 sm:pt-44 sm:pb-36 md:pt-52 md:pb-44 lg:pt-60 lg:pb-52"
    >
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="flex items-center gap-4">
              <span className="hairline" aria-hidden="true" />
              <span className="eyebrow text-brass">Mission</span>
            </div>

            <h1
              className="font-display mt-8 text-[2.25rem] leading-[1.2] tracking-tight text-british-green sm:text-[2.75rem] sm:leading-[1.15] md:mt-10 md:text-[3.25rem] md:leading-[1.1] lg:text-[3.75rem]"
              style={{ fontWeight: 700 }}
            >
              Unlock potential
              <br />
              and create new growth.
            </h1>

            <p
              className="font-display mt-7 text-lg italic text-graphite-soft sm:text-xl md:mt-8 md:text-2xl"
              style={{ fontWeight: 500 }}
            >
              Potential into Growth.
            </p>

            <div className="mt-12 max-w-3xl border-l border-brass/60 pl-6 md:mt-16 md:pl-8">
              <p
                className="font-display text-balance text-[1.25rem] leading-[1.45] text-british-green sm:text-[1.5rem] sm:leading-[1.4] md:text-[1.625rem] md:leading-[1.4] lg:text-[1.5rem] xl:text-[1.625rem]"
                style={{ fontWeight: 600 }}
              >
                The growth partner for recruitment, sales, and marketing.
              </p>
              <p className="mt-6 text-base leading-[2] text-graphite md:mt-7 md:text-[1.0625rem] md:leading-[1.95]">
                Noveriaは、採用・営業・マーケティング領域における課題に対して、戦略設計から実行支援まで伴走し、企業の成長を支援します。
              </p>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-5 md:mt-16 md:gap-6">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full bg-british-green px-7 py-3.5 text-sm tracking-wide text-porcelain transition-colors hover:bg-british-green-dark"
              >
                Contact Us
                <span
                  aria-hidden="true"
                  className="text-brass-soft transition-transform group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
              <Link
                href="#services"
                className="group inline-flex items-center gap-3 text-sm tracking-wide text-british-green"
              >
                <span className="hairline" aria-hidden="true" />
                View Services
              </Link>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center xl:col-span-4"
          >
            <div className="relative w-full max-w-[20rem] xl:max-w-[22rem]">
              <Image
                src="/images/logo-monogram.png"
                alt=""
                width={846}
                height={795}
                priority
                className="h-auto w-full object-contain"
              />
              <span
                aria-hidden="true"
                className="absolute -bottom-6 left-1/2 h-px w-16 -translate-x-1/2 bg-brass/60"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

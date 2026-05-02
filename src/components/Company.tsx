const rows: { label: string; value: React.ReactNode }[] = [
  { label: "会社名", value: "株式会社Noveria" },
  { label: "英語表記", value: "Noveria Inc." },
  { label: "代表者", value: "代表取締役 長瀬 健" },
  {
    label: "事業内容",
    value: "RPO、営業支援、マーケティング支援、コンサルティング事業",
  },
  {
    label: "お問い合わせ",
    value: (
      <a
        href="#contact"
        className="inline-flex items-center gap-2 text-british-green underline-offset-4 hover:underline"
      >
        Contact Formよりお問い合わせください
        <span aria-hidden="true" className="text-brass">
          →
        </span>
      </a>
    ),
  },
];

export default function Company() {
  return (
    <section
      id="company"
      className="bg-porcelain-dark px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-4">
          <span className="hairline" aria-hidden="true" />
          <span className="eyebrow text-brass">Company</span>
        </div>
        <h2 className="font-display mt-6 text-3xl leading-tight text-british-green md:text-5xl">
          Company
        </h2>

        <dl className="mt-12 border-t border-british-green/15 md:mt-16">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid gap-2 border-b border-british-green/15 py-6 md:grid-cols-12 md:gap-8 md:py-8"
            >
              <dt className="text-xs tracking-[0.22em] text-brass uppercase md:col-span-3 md:text-[0.7rem]">
                {row.label}
              </dt>
              <dd className="text-base text-graphite md:col-span-9 md:text-[1.0625rem]">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

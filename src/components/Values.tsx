type Value = {
  number: string;
  title: string;
  subtitle: string;
  body: string;
};

const values: Value[] = [
  {
    number: "01",
    title: "Own the Outcome",
    subtitle: "成果に責任を持つ。",
    body: "支援者ではなく、事業成長の当事者として動く。採用、営業、マーケティングのいずれにおいても、作業完了ではなく成果創出を基準にします。",
  },
  {
    number: "02",
    title: "Think Deep, Act Fast",
    subtitle: "深く考え、速く動く。",
    body: "状況を丁寧に見極めながら、止まらず実行する。完璧を待つのではなく、仮説を持って動き、改善しながら前に進めます。",
  },
  {
    number: "03",
    title: "Find the Core Issue",
    subtitle: "本質課題を見極める。",
    body: "表面的な依頼内容だけで判断せず、成果を妨げている本当の要因を見つける。採用できない、売れない、届かない背景にある構造まで捉えます。",
  },
];

export default function Values() {
  return (
    <section
      id="values"
      className="relative bg-british-green px-6 py-24 text-porcelain md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <span
              className="hairline"
              style={{ backgroundColor: "var(--color-brass-soft)" }}
              aria-hidden="true"
            />
            <span className="eyebrow text-brass-soft">Values</span>
          </div>
          <h2 className="font-display mt-6 text-3xl leading-tight md:text-5xl">
            Values
          </h2>
          <p className="mt-6 text-[0.9375rem] leading-[2] text-porcelain/80 md:text-lg md:leading-9">
            成果に向き合い、本質を見極め、速く前に進める。
          </p>
        </div>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
          {values.map((v) => (
            <div key={v.number} className="flex flex-col">
              <div className="h-px w-full bg-brass/60" aria-hidden="true" />
              <span className="font-display mt-6 text-2xl text-brass-soft md:text-3xl">
                {v.number}
              </span>
              <h3 className="font-display mt-4 text-xl text-porcelain md:text-2xl">
                {v.title}
              </h3>
              <p className="mt-2 text-sm tracking-wide text-porcelain/85">
                {v.subtitle}
              </p>
              <p className="mt-6 text-[0.9375rem] leading-[1.95] text-porcelain/75 md:leading-8">
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

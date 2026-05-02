type Service = {
  number: string;
  title: string;
  subtitle: string;
  body: string;
};

const services: Service[] = [
  {
    number: "01",
    title: "RPO",
    subtitle: "Recruitment Process Outsourcing",
    body: "採用戦略の設計から、母集団形成、スカウト運用、候補者対応、選考進行、KPI改善まで、採用活動を実行面から支援します。単なるオペレーション代行ではなく、採用課題の構造を見極め、成果につながる採用プロセスを設計・改善します。",
  },
  {
    number: "02",
    title: "Sales Consulting",
    subtitle: "営業戦略・実行支援",
    body: "営業戦略、ターゲット設計、提案資料改善、商談設計、営業プロセスの整備を通じて、売上成長につながる営業活動を支援します。事業フェーズや商材特性に応じて、再現性のある営業活動をつくるための戦略と実行を伴走します。",
  },
  {
    number: "03",
    title: "Marketing Consulting",
    subtitle: "マーケティング戦略・実行支援",
    body: "マーケティング戦略、リード獲得導線、コンテンツ設計、ブランドメッセージ設計を通じて、顧客に届く仕組みづくりを支援します。伝えるべき価値を整理し、必要な顧客に届く形へ変えることで、事業成長につながるマーケティング活動を設計します。",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-porcelain-dark px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="hairline" aria-hidden="true" />
            <span className="eyebrow text-brass">Services</span>
          </div>
          <h2 className="font-display mt-6 text-3xl leading-tight text-british-green md:text-5xl">
            Services
          </h2>
          <p className="mt-6 text-[0.9375rem] leading-[2] text-graphite md:text-lg md:leading-9">
            採用・営業・マーケティングの領域から、企業の成長を支援します。
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-8">
          {services.map((s) => (
            <article
              key={s.number}
              className="group flex h-full flex-col border border-british-green/10 bg-porcelain p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-[0_18px_40px_-24px_rgba(14,47,42,0.35)] md:p-10"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-display text-2xl text-brass md:text-3xl">
                  {s.number}
                </span>
                <span className="h-px flex-1 bg-brass/40" aria-hidden="true" />
              </div>
              <h3 className="font-display mt-8 text-2xl text-british-green md:text-[1.75rem]">
                {s.title}
              </h3>
              <p className="mt-2 text-xs tracking-[0.18em] text-graphite-soft uppercase">
                {s.subtitle}
              </p>
              <p className="mt-6 text-[0.9375rem] leading-[1.95] text-graphite md:leading-8">
                {s.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

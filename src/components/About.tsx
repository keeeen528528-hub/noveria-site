export default function About() {
  return (
    <section
      id="about"
      className="bg-porcelain px-6 py-24 md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            <span className="hairline" aria-hidden="true" />
            <span className="eyebrow text-brass">About</span>
          </div>
          <h2 className="font-display mt-6 text-3xl leading-tight text-british-green md:text-5xl">
            About Noveria
          </h2>
          <p className="mt-6 max-w-md text-[0.9375rem] leading-[2] text-graphite md:text-lg md:leading-9">
            人と企業の可能性を引き出し、
            <br className="hidden md:block" />
            成長につながる実行力を届ける。
          </p>
        </div>

        <div className="space-y-7 text-[0.9375rem] leading-[2] text-graphite md:col-span-7 md:text-[1.0625rem] md:leading-9">
          <p>
            Noveriaは、採用・営業・マーケティングの領域から、企業の成長を支援するパートナーです。
          </p>
          <p>
            企業が成長していく過程では、事業フェーズや組織状況に応じて、必要なリソースや打ち手が変化します。私たちは、表面的な課題解決にとどまらず、成果を妨げている本質的な要因を見極め、戦略設計から実行支援まで伴走します。
          </p>
          <p>
            RPO、営業支援、マーケティング支援を通じて、人と企業の可能性を引き出し、新しい成長をつくること。それがNoveriaの役割です。
          </p>
        </div>
      </div>
    </section>
  );
}

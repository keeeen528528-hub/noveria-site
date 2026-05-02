import Image from "next/image";

export default function Message() {
  return (
    <section
      id="message"
      className="relative overflow-hidden bg-porcelain px-6 py-24 md:px-10 md:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-12 hidden opacity-[0.05] md:block"
      >
        <Image
          src="/images/logo-monogram.png"
          alt=""
          width={520}
          height={520}
          className="h-[28rem] w-[28rem] object-contain"
        />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="flex items-center gap-4">
          <span className="hairline" aria-hidden="true" />
          <span className="eyebrow text-brass">Message</span>
        </div>
        <h2 className="font-display mt-6 text-3xl leading-tight text-british-green md:text-5xl">
          Message
        </h2>
        <p className="mt-6 text-[0.9375rem] leading-[2] text-graphite md:text-lg md:leading-9">
          代表メッセージ
        </p>

        <div className="mt-12 space-y-7 text-[0.9375rem] leading-[2] text-graphite md:mt-16 md:space-y-8 md:text-[1.0625rem] md:leading-9">
          <p>
            企業が成長していくうえで、採用・営業・マーケティングは欠かせない領域です。
            <br className="hidden md:block" />
            一方で、現場では「何から手をつけるべきか」「どこに課題があるのか」が見えづらく、前に進みたくても進みきれない場面が多くあります。
          </p>
          <p>
            Noveriaは、そうした企業に対して、助言だけで終わるのではなく、成果に向き合いながら一緒に前に進むパートナーでありたいと考えています。
          </p>
          <p>
            表面的な打ち手ではなく、本質的な課題を見極め、必要なリソースと実行力を届ける。
            <br className="hidden md:block" />
            採用・営業・マーケティングの領域から、人と企業の可能性を引き出し、新しい成長をつくっていく。
          </p>
          <p>それが、Noveriaを通じて実現したいことです。</p>
        </div>

        <div className="mt-14 flex items-center gap-4 md:justify-end">
          <span className="hairline" aria-hidden="true" />
          <div className="text-sm text-graphite-soft">
            代表取締役{" "}
            <span className="font-display ml-2 text-base text-british-green md:text-lg">
              長瀬 健
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const articles = [
    {
      title: "What infertility means",
      text: "Infertility is the difficulty of getting pregnant after 12 months of regular, unprotected sex. It can affect women, men, or both partners.",
      points: ["Primary or secondary infertility", "Can involve one or both partners", "Early evaluation helps identify causes"],
    },
    {
      title: "Common causes",
      text: "Hormone problems, ovulation issues, blocked fallopian tubes, endometriosis, low sperm count, and lifestyle factors can all play a role.",
      points: ["Ovulation disorders", "Male-factor infertility", "Age-related fertility changes"],
    },
    {
      title: "How doctors diagnose it",
      text: "Doctors may use blood tests, ultrasound, semen analysis, ovulation tracking, and other exams to understand the cause of infertility.",
      points: ["Medical history review", "Hormone and fertility tests", "Partner evaluation"],
    },
    {
      title: "Treatment options",
      text: "Treatment can include medicine, hormone support, surgery, lifestyle changes, or assisted reproductive technologies such as IVF.",
      points: ["Medication for ovulation", "Surgical treatment if needed", "Specialist fertility care"],
    },
  ];

  const tips = [
    {
      title: "Maintain a healthy weight",
      text: "A balanced weight can improve hormone balance and ovulation in many people.",
    },
    {
      title: "Avoid smoking and drugs",
      text: "Tobacco, alcohol misuse, and recreational drugs can reduce fertility in both partners.",
    },
    {
      title: "Protect against STIs",
      text: "Use protection and get tested early because untreated infections can damage reproductive organs.",
    },
    {
      title: "Track menstrual cycles",
      text: "Recording cycles, symptoms, and timing of ovulation can help spot patterns and guide treatment.",
    },
    {
      title: "Manage stress and sleep",
      text: "Healthy sleep, movement, and stress control support overall hormone health and wellbeing.",
    },
    {
      title: "Seek early medical advice",
      text: "If pregnancy does not happen after a year, or sooner with known issues, speak to a healthcare professional.",
    },
  ];

  return (
    <main className="min-h-screen">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 py-6 sm:px-8 lg:px-10">
        <header className="rounded-[2rem] border border-white/60 bg-white/75 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                Infertility Awareness and Support
              </div>
              <div className="space-y-3">
                <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                  A friendly guide to infertility, care, and prevention
                </h1>
                <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  This responsive website explains infertility in simple language, covers common causes and treatments,
                  and gives practical health tips for both partners.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="#articles" className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800">
                  Read articles
                </a>
                <a href="#tips" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-slate-400">
                  Health tips
                </a>
              </div>
            </div>

            <div className="grid gap-3 rounded-[1.75rem] bg-gradient-to-br from-indigo-600 to-sky-500 p-5 text-white shadow-lg sm:grid-cols-2 lg:w-[28rem]">
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-white/80">Topic focus</p>
                <p className="mt-1 text-2xl font-extrabold">Infertility</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <p className="text-sm text-white/80">Best for</p>
                <p className="mt-1 text-2xl font-extrabold">Students & visitors</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 backdrop-blur sm:col-span-2">
                <p className="text-sm text-white/80">Quick fact</p>
                <p className="mt-1 text-sm leading-6">
                  Infertility can affect any couple. Early medical advice helps many people find a clearer path forward.
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            ["1 in 6", "couples worldwide experience fertility challenges."],
            ["Male + female", "causes may come from either partner or both."],
            ["12 months", "is the usual time to seek evaluation."],
            ["Many options", "medicines, procedures, and support can help."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-white/80 p-5 shadow-sm">
              <p className="text-3xl font-black text-indigo-600">{title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </div>
          ))}
        </section>

        <section id="articles" className="space-y-6 rounded-[2rem] border border-white/60 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Articles on each topic</p>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">Infertility topics explained clearly</h2>
            <p className="text-slate-600">Each card gives a short article-style summary so the site stays easy to read and study.</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {articles.map((article) => (
              <article key={article.title} className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-xl font-bold text-slate-900">{article.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{article.text}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {article.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-white/60 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-6">
            <div className="max-w-3xl space-y-2">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Embedded videos</p>
              <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">Helpful video resources</h2>
              <p className="text-slate-600">These embeds support visual learning and make the page feel more interactive.</p>
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
              {[
                {
                  title: "Understanding infertility",
                  src: "https://www.youtube.com/embed/4R1y8QW3U1k",
                },
                {
                  title: "Fertility health basics",
                  src: "https://www.youtube.com/embed/8M3k1n2mYfY",
                },
              ].map((video) => (
                <div key={video.title} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-50">
                  <div className="aspect-video">
                    <iframe
                      className="h-full w-full"
                      src={video.src}
                      title={video.title}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                  <p className="p-4 text-sm font-medium text-slate-700">{video.title}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-[2rem] border border-white/60 bg-gradient-to-br from-slate-900 to-indigo-950 p-5 text-white shadow-[0_18px_50px_rgba(15,23,42,0.12)] sm:p-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-200">When to seek help</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Warning signs that need attention</h2>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-200">
              {[
                "No pregnancy after 12 months of trying, or after 6 months if age is 35+.",
                "Irregular or absent periods that make ovulation hard to predict.",
                "Severe pelvic pain, painful periods, or pain during sex.",
                "A history of STIs, pelvic surgery, or known reproductive issues.",
              ].map((item) => (
                <li key={item} className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm">
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </section>

        <section id="tips" className="rounded-[2rem] border border-white/60 bg-white/80 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600">Health tips and prevention strategies</p>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">Simple habits that support reproductive health</h2>
            <p className="text-slate-600">These tips can lower risk, support fertility, and encourage earlier treatment if problems appear.</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {tips.map((tip, index) => (
              <div key={tip.title} className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{tip.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{tip.text}</p>
              </div>
            ))}
          </div>
        </section>

        <footer className="rounded-[2rem] bg-slate-900 px-5 py-8 text-center text-sm text-slate-300 sm:px-6">
          <p className="font-semibold text-white">Infertility Awareness Website</p>
          <p className="mt-2">A clean, responsive Next.js and Tailwind site for education and awareness.</p>
        </footer>
      </section>
    </main>
  );
}

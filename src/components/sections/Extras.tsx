import Header from "@/src/components/ui/Header";
import {
  about,
  debugLog,
  education,
  stories,
  videoUrl,
} from "@/src/data/content";

const card = "rounded-2xl border border-white/10 bg-footer-bg p-6";
const section = "scroll-mt-16 py-10";

export const About = () => (
  <section id="about" className={section}>
    <Header title="About Me" />
    <div className="mx-auto mt-5 max-w-3xl space-y-4 text-paragraph text-lg">
      {about.filter(Boolean).map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  </section>
);

export const Education = () => (
  <section id="education" className={section}>
    <Header title="Education" />
    <div className={`${card} mx-auto mt-5 max-w-3xl`}>
      <h3 className="font-hanken text-xl font-bold">{education.degree}</h3>
      <p className="text-paragraph">
        {[education.institution, education.session].filter(Boolean).join(" | ")}
      </p>
      <p className="text-light-blue">{education.status}</p>
    </div>
  </section>
);

export const DebugLog = () => (
  <section id="debug-log" className={section}>
    <Header title="Debug Log" />
    <p className="text-center text-paragraph">
      Things that broke, and what was really wrong.
    </p>
    <div className="mx-auto mt-5 max-w-3xl space-y-4 font-jetbrains text-sm">
      {debugLog.map((d) => (
        <div key={d.problem} className={card}>
          <p className="text-red-300">Problem: {d.problem}</p>
          <p className="mt-2 text-green-300">Cause: {d.cause}</p>
        </div>
      ))}
    </div>
  </section>
);

export const Blog = () => {
  const list = stories.filter((s) => s.title && s.body);
  if (!list.length) return null;
  return (
    <section id="blog" className={section}>
      <Header title="Blog" />
      <div className="mt-5 grid items-start gap-6 md:grid-cols-2">
        {list.map((s) => (
          <article key={s.title} className={card}>
            <h3 className="font-hanken text-2xl font-bold">{s.title}</h3>
            <details className="mt-3">
              <summary className="cursor-pointer text-light-blue">
                Read story
              </summary>
              <p className="mt-3 whitespace-pre-line text-paragraph">
                {s.body}
              </p>
              {s.linkedin && (
                <a
                  href={s.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block underline"
                >
                  Also on LinkedIn
                </a>
              )}
            </details>
          </article>
        ))}
      </div>
    </section>
  );
};

export const VideoResume = () =>
  videoUrl ? (
    <section id="video" className={section}>
      <Header title="Video Resume" />
      <iframe
        src={videoUrl}
        title="Video resume"
        allowFullScreen
        className="mx-auto mt-5 aspect-video w-full max-w-3xl rounded-2xl"
      />
    </section>
  ) : null;

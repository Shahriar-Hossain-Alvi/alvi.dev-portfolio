import CopyEmailButton from "@/src/components/ui/CopyEmailButton";
import { phone } from "@/src/data/content";
import { GitHub, LinkedIn } from "@deemlol/next-icons";

const EMAIL = "shahriarhossainalvi@gmail.com";

const SocialLink = ({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="group relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-heading transition duration-200 hover:-translate-y-1 hover:border-light-blue/50 hover:text-light-blue focus-visible:border-light-blue"
  >
    {children}
    <span
      role="tooltip"
      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black px-2 py-1 text-xs text-heading opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {label}
    </span>
  </a>
);

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-16 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* Left: pitch */}
        <div>
          <p className="mb-3 font-jetbrains text-xs uppercase tracking-widest text-light-blue">
            Contact
          </p>
          <h2 className="py-2 font-hanken text-4xl font-bold text-heading md:text-5xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 max-w-md text-lg text-paragraph">
            Whether you have a question, an opportunity, or just want to say hi,
            I&apos;ll try my best to get back to you!
          </p>
        </div>

        {/* Right: contact card */}
        <div className="relative isolate w-full max-w-md md:justify-self-end">
          <div className="absolute -inset-1 -z-10 rounded-2xl bg-linear-to-br from-light-blue/20 via-transparent to-button/20 blur-xl" />

          <div className="space-y-6 rounded-2xl border border-white/10 bg-footer-bg p-6">
            <div className="flex items-center gap-2 font-jetbrains text-xs text-paragraph">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
              </span>
              Open to new opportunities
            </div>

            <div>
              <p className="mb-2 font-jetbrains text-xs uppercase tracking-widest text-paragraph">
                Email
              </p>
              <div className="flex items-center justify-between gap-3">
                <a href={`mailto:${EMAIL}`} className="break-all font-jetbrains text-heading">
                  {EMAIL}
                </a>
                <CopyEmailButton email={EMAIL} />
              </div>
            </div>

            {phone && (
              <a href={`tel:${phone}`} className="block text-heading">
                Phone: {phone}
              </a>
            )}

            <div>
              <p className="mb-2 font-jetbrains text-xs uppercase tracking-widest text-paragraph">
                Location
              </p>
              <p className="text-heading">Dhaka, Bangladesh</p>
            </div>

            <div className="flex items-center gap-3 border-t border-white/10 pt-6">
              <SocialLink
                href="https://github.com/Shahriar-Hossain-Alvi"
                label="GitHub"
              >
                {/* <i className="devicon-github-original text-2xl" /> */}
                <GitHub size={24} color="#FFFFFF" strokeWidth={1.5} />
              </SocialLink>

              <SocialLink
                href="https://www.linkedin.com/in/md-shahriar-hossain-alvi"
                label="LinkedIn"
              >
                {/* <i className="devicon-linkedin-plain text-2xl" /> */}
                <LinkedIn size={24} color="#FFFFFF" strokeWidth={1.5} />
              </SocialLink>

              <SocialLink
                href="https://drive.google.com/file/d/1_iPHkToNzx47hAFydLOmrP2u7Kn5j11j/view?usp=sharing"
                label="Resume"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M8 13h8M8 17h5" />
                </svg>
              </SocialLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

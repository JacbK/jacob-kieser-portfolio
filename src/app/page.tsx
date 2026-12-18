import { ArrowUpRight } from "lucide-react";
import Footer from "./footer";

const projects = [
  {
    title: "lakeserve, a real-time sql engine for iceberg",
    href: "https://github.com/contrastdata/lakeserve",
    date: "2026-12-03",
    label: "december 3, 2026",
  },
  {
    title: "launching embrasure (now contrast)",
    href: "https://x.com/jacobkieser/status/2077492771959734761",
    date: "2026-07-15",
    label: "july 15, 2026",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-[39rem] px-4 py-12 sm:px-8 sm:pb-16 sm:pt-24">
      <header>
        <h1 className="mb-3 text-3xl font-[675] tracking-[-0.04em] sm:mb-4 sm:text-[2.125rem] sm:leading-tight">
          jacob kieser
        </h1>
        <p className="text-pretty leading-normal sm:text-[1.0625rem]">
          i cofounded{" "}
          <a className="brand contrast" href="https://contrastdb.com/">
            contrast
          </a>{" "}
          to build databases and infra for the future of superintelligence.
          previously, i studied cs at the{" "}
          <a className="brand uw" href="https://www.washington.edu/">
            university of washington
          </a>{" "}
          and worked on data infra at{" "}
          <a className="brand uber" href="https://www.uber.com/">
            uber
          </a>{" "}
          and{" "}
          <a className="brand palantir" href="https://www.palantir.com/">
            palantir
          </a>
          .
        </p>
      </header>

      <ul
        aria-label="Selected projects and posts"
        className="mt-7 space-y-1 sm:mt-10 sm:space-y-4"
      >
        {projects.map(({ title, href, date, label }) => (
          <li key={href}>
            <a
              className="project flex items-center justify-between gap-4 sm:gap-6"
              href={href}
            >
              <span className="text-balance font-[525] sm:text-[1.0625rem]">
                {title}
              </span>
              <time
                className="relative shrink-0 text-[0.8125rem] leading-5 tabular-nums sm:text-sm"
                dateTime={date}
              >
                {label}
                <ArrowUpRight
                  aria-hidden
                  size={12}
                  className="absolute left-full top-1 ml-1"
                />
              </time>
            </a>
          </li>
        ))}
      </ul>

      <Footer />
    </main>
  );
}

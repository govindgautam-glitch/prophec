import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  BLOG_POSTS,
  BLOG_POSTS_BY_SLUG,
  formatPostDate,
  getPostHeadings,
  type BlogBlock,
  type BlogPost,
} from "@/data/blogPosts";

// Allow blocking route for URL data access under Next.js 16 cacheComponents
export const instant = false;

const SITE_URL = "https://www.prophec.ai";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS_BY_SLUG[slug];

  if (!post) {
    return { title: "Article Not Found — PropheC AI" };
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    authors: [{ name: post.author.name, url: SITE_URL }],
    category: post.category,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      url,
      siteName: "PropheC AI",
      locale: "en_IN",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      section: post.category,
      tags: post.keywords,
      images: [
        {
          url: post.hero.src,
          width: post.hero.width,
          height: post.hero.height,
          alt: post.hero.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
      images: [post.hero.src],
    },
  };
}

function countWords(post: BlogPost): number {
  const text = post.body
    .map((block) => {
      switch (block.kind) {
        case "heading":
        case "paragraph":
          return block.text;
        case "list":
          return block.items.join(" ");
        case "steps":
          return block.items.map((i) => `${i.title} ${i.text}`).join(" ");
        case "table":
          return [...block.headers, ...block.rows.flat(), block.caption ?? ""].join(" ");
        case "callout":
          return `${block.label} ${block.text}`;
      }
    })
    .join(" ");

  return text.split(/\s+/).filter(Boolean).length;
}

function buildJsonLd(post: BlogPost) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const publisher = {
    "@type": "Organization",
    name: "PropheC AI",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/brand/prophec-logo-dark.png`,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        alternativeHeadline: post.seoTitle,
        description: post.metaDescription,
        abstract: post.answerSummary,
        image: [`${SITE_URL}${post.hero.src}`],
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { "@type": "Organization", name: post.author.name, url: SITE_URL },
        publisher,
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        keywords: post.keywords.join(", "),
        articleSection: post.category,
        inLanguage: "en-IN",
        wordCount: countWords(post),
        isAccessibleForFree: true,
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["#quick-answer", "#key-takeaways"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

const INLINE_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders [label](/href) markers inside body copy as real links. */
function renderInline(text: string): React.ReactNode {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;

  for (const match of text.matchAll(INLINE_LINK)) {
    const [full, label, href] = match;
    const start = match.index ?? 0;

    if (start > cursor) nodes.push(text.slice(cursor, start));
    nodes.push(
      <Link
        key={start}
        href={href}
        className="text-[#52D370] font-medium underline decoration-[#52D370]/40 underline-offset-4 hover:decoration-[#52D370] transition-colors"
      >
        {label}
      </Link>
    );
    cursor = start + full.length;
  }

  if (cursor === 0) return text;
  if (cursor < text.length) nodes.push(text.slice(cursor));

  return nodes;
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.kind) {
    case "heading":
      return (
        <h2
          id={block.id}
          className="scroll-mt-32 font-urbanist font-extrabold text-2xl sm:text-3xl md:text-[34px] text-[#F5F7F3] tracking-tight leading-tight mt-14 sm:mt-16 mb-4 text-balance"
        >
          {block.text}
        </h2>
      );

    case "paragraph":
      return <p className="mt-4 first:mt-0">{renderInline(block.text)}</p>;

    case "list": {
      const items = block.items.map((item, idx) => (
        <li key={idx} className="flex gap-3">
          {block.ordered ? (
            <span className="shrink-0 mt-0.5 w-6 h-6 rounded-full bg-[#52D370]/15 border border-[#52D370]/40 text-[#52D370] font-mono text-[11px] font-bold flex items-center justify-center">
              {idx + 1}
            </span>
          ) : (
            <span
              className="shrink-0 mt-[11px] w-1.5 h-1.5 rounded-full bg-[#52D370]"
              aria-hidden="true"
            />
          )}
          <span>{renderInline(item)}</span>
        </li>
      ));

      return block.ordered ? (
        <ol className="mt-5 space-y-3.5">{items}</ol>
      ) : (
        <ul className="mt-5 space-y-3.5">{items}</ul>
      );
    }

    case "steps":
      return (
        <ol className="mt-6 space-y-3">
          {block.items.map((step, idx) => (
            <li
              key={idx}
              className="relative rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="shrink-0 w-7 h-7 rounded-full bg-[#52D370] text-[#091c09] font-mono text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <h3 className="font-urbanist font-bold text-lg sm:text-xl text-[#F5F7F3] tracking-tight">
                  {step.title}
                </h3>
              </div>
              <p className="text-[15px] sm:text-base text-[#B9C9B7] leading-relaxed pl-10">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      );

    case "table":
      return (
        <figure className="mt-7 -mx-4 sm:mx-0">
          <div className="overflow-x-auto px-4 sm:px-0">
            <table className="w-full min-w-[560px] border-collapse text-left text-[14px] sm:text-[15px]">
              <thead>
                <tr>
                  {block.headers.map((header, idx) => (
                    <th
                      key={header}
                      scope="col"
                      className={`border-b border-[#52D370]/35 pb-3 pt-0 pr-4 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                        idx === 0 ? "text-[#A5B0A4]" : "text-[#52D370]"
                      }`}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="align-top">
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`border-b border-white/10 py-3.5 pr-4 leading-relaxed ${
                          cellIdx === 0
                            ? "font-semibold text-[#F5F7F3] w-[28%]"
                            : "text-[#C0D0BE]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-[13px] text-[#8E9C8D] italic">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );

    case "callout":
      return (
        <aside className="mt-7 rounded-2xl border border-[#FDC836]/30 bg-[#FDC836]/[0.07] p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#FDC836]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#FDC836]">
              {block.label}
            </span>
          </div>
          <p className="text-[15px] sm:text-base text-[#E2E9DF] leading-relaxed">
            {block.text}
          </p>
        </aside>
      );
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS_BY_SLUG[slug];

  if (!post) {
    notFound();
  }

  const headings = getPostHeadings(post);
  const related = post.relatedSlugs
    .map((s) => BLOG_POSTS_BY_SLUG[s])
    .filter(Boolean);

  return (
    <div className="relative w-full min-h-screen bg-[#091c09] text-white selection:bg-[#52D370] selection:text-[#091c09] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildJsonLd(post)).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* Article header */}
      <header className="relative w-full pt-32 sm:pt-40 md:pt-44 pb-10 sm:pb-14 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(82, 211, 112, 0.12) 0%, rgba(9, 28, 9, 0.6) 55%, #091c09 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035] z-0"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-5 md:px-9 lg:px-14 z-10">
          {/* Breadcrumb row */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-between gap-4 mb-8 sm:mb-12"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs sm:text-[13px] font-mono font-medium text-[#C5D6C1] hover:text-white transition-all group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>All Insights</span>
            </Link>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.07] border border-white/[0.14] text-[11px] font-mono font-semibold tracking-wider text-[#C5D6C1] uppercase">
              {post.category}
            </span>
          </nav>

          <div className="max-w-[820px]">
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] text-[#52D370] uppercase block mb-3">
              PropheC Insights
            </span>

            <h1 className="font-urbanist font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[56px] text-[#F5F7F3] tracking-tight leading-[1.08] mb-5 text-balance">
              {post.title}
            </h1>

            <p className="font-urbanist text-lg sm:text-xl md:text-2xl text-[#C5D6C1] leading-snug mb-8 text-balance">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-[13px] font-mono text-[#A5B0A4]">
              <span className="text-[#F5F7F3] font-semibold">{post.author.name}</span>
              <span aria-hidden="true">•</span>
              <span>{post.author.role}</span>
              <span aria-hidden="true">•</span>
              <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              <span aria-hidden="true">•</span>
              <span>{post.readingMinutes} min read</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero image */}
      <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-5 md:px-9 lg:px-14 z-10">
        <div className="relative w-full aspect-[1200/630] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/12 bg-white/[0.03]">
          <Image
            src={post.hero.src}
            alt={post.hero.alt}
            fill
            sizes="(max-width: 1240px) 100vw, 1160px"
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Article body */}
      <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-5 md:px-9 lg:px-14 z-10 pb-20 sm:pb-28">
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_248px] lg:gap-14 xl:gap-20">
          <article className="max-w-[760px] pt-12 sm:pt-16">
            {/* Quick answer — direct answer block for answer engines */}
            <section
              id="quick-answer"
              aria-labelledby="quick-answer-label"
              className="rounded-2xl border border-[#52D370]/30 bg-[#52D370]/[0.08] p-5 sm:p-7"
            >
              <h2
                id="quick-answer-label"
                className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#52D370] mb-3"
              >
                The short answer
              </h2>
              <p className="font-urbanist text-base sm:text-lg text-[#E6EFE3] leading-relaxed">
                {post.answerSummary}
              </p>
            </section>

            {/* Key takeaways */}
            <section
              id="key-takeaways"
              aria-labelledby="key-takeaways-label"
              className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7"
            >
              <h2
                id="key-takeaways-label"
                className="font-urbanist font-bold text-xl sm:text-2xl text-[#F5F7F3] tracking-tight mb-4"
              >
                Key takeaways
              </h2>
              <ul className="space-y-3">
                {post.keyTakeaways.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Check
                      className="shrink-0 mt-1 w-4 h-4 text-[#52D370]"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] sm:text-base text-[#C8D7C6] leading-relaxed">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Mobile table of contents */}
            <nav
              aria-label="On this page"
              className="lg:hidden mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5B0A4] mb-3">
                On this page
              </span>
              <ol className="space-y-2">
                {headings.map((heading, idx) => (
                  <li key={heading.id} className="flex gap-2.5 text-[14px]">
                    <span className="font-mono text-[11px] text-[#52D370] mt-[3px]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${heading.id}`}
                      className="text-[#C5D6C1] hover:text-white transition-colors"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Prose */}
            <div className="font-urbanist text-[16.5px] sm:text-[17.5px] text-[#CBD9C8] leading-[1.75]">
              {post.body.map((block, idx) => (
                <Block key={idx} block={block} />
              ))}
            </div>

            {/* FAQ — visible answers mirrored in FAQPage schema */}
            <section
              aria-labelledby="faq-heading"
              className="mt-16 sm:mt-20 pt-10 border-t border-white/10"
            >
              <h2
                id="faq-heading"
                className="font-urbanist font-extrabold text-2xl sm:text-3xl md:text-[34px] text-[#F5F7F3] tracking-tight leading-tight mb-2"
              >
                Frequently asked questions
              </h2>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-[#A5B0A4] mb-7">
                {post.primaryKeyword}
              </p>

              <div className="space-y-3">
                {post.faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] px-5 sm:px-6 py-4 sm:py-5 open:border-[#52D370]/30 open:bg-[#52D370]/[0.06] transition-colors"
                  >
                    <summary className="flex items-start justify-between gap-4 cursor-pointer list-none font-urbanist font-bold text-base sm:text-lg text-[#F5F7F3] marker:hidden">
                      <span>{faq.question}</span>
                      <span
                        className="shrink-0 mt-1 w-5 h-5 rounded-full border border-white/25 text-[#52D370] flex items-center justify-center text-sm leading-none transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-[15px] sm:text-base text-[#C0D0BE] leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Conversion block */}
            <section className="mt-14 sm:mt-16 rounded-3xl border border-[#52D370]/30 bg-gradient-to-br from-[#52D370]/[0.14] to-transparent p-7 sm:p-10">
              <h2 className="font-urbanist font-extrabold text-2xl sm:text-3xl text-[#F5F7F3] tracking-tight leading-tight mb-3 text-balance">
                {post.cta.heading}
              </h2>
              <p className="text-[15px] sm:text-base text-[#C8D7C6] leading-relaxed max-w-xl mb-7">
                {post.cta.text}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/#argus"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#52D370] hover:bg-[#52D370]/90 text-[#091c09] font-urbanist font-bold text-sm tracking-wide transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Explore Argus <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/#services"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-[#F5F7F3] font-urbanist font-bold text-sm tracking-wide transition-all"
                >
                  See our AI ecosystem
                </Link>
              </div>
            </section>

            {/* Related reading */}
            {related.length > 0 && (
              <section
                aria-labelledby="related-heading"
                className="mt-14 sm:mt-16 pt-10 border-t border-white/10"
              >
                <h2
                  id="related-heading"
                  className="font-urbanist font-bold text-xl sm:text-2xl text-[#F5F7F3] tracking-tight mb-5"
                >
                  Keep reading
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="group rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#52D370]/35 p-5 transition-all"
                    >
                      <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#52D370] mb-2">
                        {item.category}
                      </span>
                      <span className="block font-urbanist font-bold text-base sm:text-lg text-[#F5F7F3] leading-snug mb-2 text-balance">
                        {item.title}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[12px] text-[#A5B0A4] group-hover:text-[#52D370] transition-colors">
                        Read article
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {/* Desktop sticky table of contents */}
          <aside className="hidden lg:block pt-16">
            <nav aria-label="On this page" className="sticky top-32">
              <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5B0A4] mb-4 pb-3 border-b border-white/10">
                On this page
              </span>
              <ol className="space-y-2.5">
                {headings.map((heading, idx) => (
                  <li key={heading.id} className="flex gap-2.5 text-[13.5px] leading-snug">
                    <span className="font-mono text-[11px] text-[#52D370] mt-[3px]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <a
                      href={`#${heading.id}`}
                      className="text-[#B4C4B2] hover:text-white transition-colors"
                    >
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-8 pt-6 border-t border-white/10">
                <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#A5B0A4] mb-3">
                  Topics
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {post.keywords.slice(0, 5).map((keyword) => (
                    <span
                      key={keyword}
                      className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/12 text-[11px] text-[#C5D6C1]"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </nav>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}

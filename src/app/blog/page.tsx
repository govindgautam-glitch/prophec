import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BLOG_POSTS_SORTED, formatPostDate } from "@/data/blogPosts";

const SITE_URL = "https://www.prophec.ai";

const PAGE_TITLE = "AI Agents & Automation Insights";
const PAGE_DESCRIPTION =
  "Practical guides on AI agents, workflow automation and business systems — how they are architected, where they pay off, and the guardrails that keep them safe.";

export const metadata: Metadata = {
  title: "Blog — AI Agents & Automation Insights | PropheC AI",
  description: PAGE_DESCRIPTION,
  keywords: [
    "AI agents blog",
    "AI automation insights",
    "workflow automation guides",
    "agentic AI",
    "enterprise AI India",
    "business process automation",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: "PropheC AI Insights — AI Agents & Automation",
    description: PAGE_DESCRIPTION,
    url: `${SITE_URL}/blog`,
    siteName: "PropheC AI",
    locale: "en_IN",
    images: [
      {
        url: BLOG_POSTS_SORTED[0].hero.src,
        width: 1200,
        height: 630,
        alt: BLOG_POSTS_SORTED[0].hero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PropheC AI Insights — AI Agents & Automation",
    description: PAGE_DESCRIPTION,
    images: [BLOG_POSTS_SORTED[0].hero.src],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: `PropheC AI — ${PAGE_TITLE}`,
      description: PAGE_DESCRIPTION,
      url: `${SITE_URL}/blog`,
      inLanguage: "en-IN",
      publisher: {
        "@type": "Organization",
        name: "PropheC AI",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/prophec-logo-dark.png`,
        },
      },
      blogPost: BLOG_POSTS_SORTED.map((post) => ({
        "@type": "BlogPosting",
        "@id": `${SITE_URL}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.metaDescription,
        url: `${SITE_URL}/blog/${post.slug}`,
        image: `${SITE_URL}${post.hero.src}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { "@type": "Organization", name: post.author.name, url: SITE_URL },
        keywords: post.keywords.join(", "),
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/blog#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      ],
    },
  ],
};

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS_SORTED;

  return (
    <div className="relative w-full min-h-screen bg-[#091c09] text-white selection:bg-[#52D370] selection:text-[#091c09] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      {/* Header */}
      <section className="relative w-full pt-32 sm:pt-40 md:pt-44 pb-12 sm:pb-16 overflow-hidden border-b border-white/10">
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
          <nav aria-label="Breadcrumb" className="mb-8 sm:mb-12">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs sm:text-[13px] font-mono font-medium text-[#C5D6C1] hover:text-white transition-all group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
            </Link>
          </nav>

          <div className="max-w-3xl">
            <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] text-[#52D370] uppercase block mb-3">
              PropheC Insights
            </span>
            <h1 className="font-urbanist font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#F5F7F3] tracking-tight leading-[1.08] mb-5 text-balance">
              {PAGE_TITLE}
            </h1>
            <p className="font-urbanist text-base sm:text-lg md:text-xl text-[#C5D6C1] leading-relaxed">
              {PAGE_DESCRIPTION}
            </p>
          </div>
        </div>
      </section>

      {/* Featured post */}
      <section className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-5 md:px-9 lg:px-14 pt-12 sm:pt-16 z-10">
        <Link
          href={`/blog/${featured.slug}`}
          className="group grid lg:grid-cols-2 gap-7 lg:gap-12 items-center rounded-3xl border border-white/10 hover:border-[#52D370]/35 bg-white/[0.03] hover:bg-white/[0.06] p-5 sm:p-7 lg:p-9 transition-all"
        >
          <div className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-white/12">
            <Image
              src={featured.hero.src}
              alt={featured.hero.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              priority
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="px-3 py-1 rounded-full bg-[#52D370]/15 border border-[#52D370]/35 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#52D370]">
                Latest
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#A5B0A4]">
                {featured.category}
              </span>
            </div>

            <h2 className="font-urbanist font-extrabold text-2xl sm:text-3xl lg:text-[38px] text-[#F5F7F3] tracking-tight leading-[1.12] mb-4 text-balance">
              {featured.title}
            </h2>

            <p className="font-urbanist text-[15px] sm:text-base lg:text-lg text-[#BDCCBB] leading-relaxed mb-6">
              {featured.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] text-[#A5B0A4] mb-6">
              <time dateTime={featured.publishedAt}>
                {formatPostDate(featured.publishedAt)}
              </time>
              <span aria-hidden="true">•</span>
              <span>{featured.readingMinutes} min read</span>
            </div>

            <span className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#52D370] text-[#091c09] font-urbanist font-bold text-sm tracking-wide transition-transform group-hover:scale-[1.02]">
              Read the guide
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </section>

      {/* Remaining posts */}
      {rest.length > 0 && (
        <section
          aria-labelledby="all-articles"
          className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-5 md:px-9 lg:px-14 pt-16 sm:pt-20 pb-20 sm:pb-28 z-10"
        >
          <h2
            id="all-articles"
            className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#52D370] mb-6 pb-4 border-b border-white/10"
          >
            More insights
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 hover:border-[#52D370]/35 bg-white/[0.03] hover:bg-white/[0.07] overflow-hidden transition-all"
              >
                <div className="relative w-full aspect-[1200/630] border-b border-white/10">
                  <Image
                    src={post.hero.src}
                    alt={post.hero.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#52D370] mb-2.5">
                    {post.category}
                  </span>
                  <h3 className="font-urbanist font-bold text-lg sm:text-xl text-[#F5F7F3] tracking-tight leading-snug mb-3 text-balance">
                    {post.title}
                  </h3>
                  <p className="font-urbanist text-[14.5px] text-[#AEBEAC] leading-relaxed mb-5 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-white/[0.08] font-mono text-[11.5px] text-[#A5B0A4]">
                    <time dateTime={post.publishedAt}>
                      {formatPostDate(post.publishedAt)}
                    </time>
                    <span className="inline-flex items-center gap-1 group-hover:text-[#52D370] transition-colors">
                      {post.readingMinutes} min
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

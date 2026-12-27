import React, { useState, useEffect } from 'react';
import { BLOG_POSTS, BlogPost, getBlogPostUrlPath, getBlogPostNavSlug } from '../data/blogData';
import { PHONE_NUMBER, PHONE_HREF } from '../data/siteData';
import { linkifyText } from '../utils/linkifyContent';
import {
  BookOpen,
  Calendar,
  Clock,
  ArrowRight,
  Search,
  CheckCircle,
  Phone,
  Tag,
  Share2,
  ChevronLeft,
  ShieldCheck,
  Droplets,
  AlertTriangle,
  Flame,
  Waves,
  ExternalLink
} from 'lucide-react';

interface BlogPageProps {
  onNavigate: (slug: string) => void;
  activePostSlug?: string;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onNavigate, activePostSlug }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(
    activePostSlug ? BLOG_POSTS.find((p) => p.slug === activePostSlug) || null : null
  );
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    setSelectedPost(activePostSlug ? BLOG_POSTS.find((p) => p.slug === activePostSlug) || null : null);
  }, [activePostSlug]);

  const categories = ['All', 'Slab Leaks', 'Pool Leaks', 'Gas Leaks', 'Water Leaks', 'Prevention & Tips'];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleShare = (post: BlogPost) => {
    const url = `${window.location.origin}${getBlogPostUrlPath(post)}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // If a post is selected to read
  if (selectedPost) {
    return (
      <article className="min-h-screen bg-slate-50 text-slate-900 pb-20">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-medium">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('');
                }}
                className="hover:text-[#1E70B8] transition-colors"
              >
                Spring Valley, NV
              </a>
              <span className="text-slate-300">&gt;</span>
              <a
                href="/blog/"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedPost(null);
                  onNavigate('blog');
                }}
                className="hover:text-[#1E70B8] transition-colors"
              >
                Blog &amp; Leak Guides
              </a>
              <span className="text-slate-300">&gt;</span>
              <span className="text-slate-900 font-semibold truncate max-w-xs sm:max-w-md" aria-current="page">
                {selectedPost.title}
              </span>
            </nav>
          </div>
        </div>

        {/* Article Header */}
        <header className="bg-white border-b border-slate-200 py-10 lg:py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setSelectedPost(null)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E70B8] hover:text-[#0F2942] uppercase tracking-wider mb-6 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to All Articles</span>
            </button>

            <div className="flex items-center gap-3 text-xs font-semibold text-slate-500 mb-4">
              <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-900 font-medium border border-amber-200/60">
                {selectedPost.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {selectedPost.date}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {selectedPost.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight mb-6 font-display">
              {selectedPost.h1 || selectedPost.title}
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed mb-6 font-light">
              {selectedPost.excerpt}
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0F2942] text-white flex items-center justify-center font-bold text-sm">
                  SV
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">{selectedPost.author}</div>
                  <div className="text-xs text-slate-500">{selectedPost.authorRole} • Spring Valley, NV</div>
                </div>
              </div>

              <button
                onClick={() => handleShare(selectedPost)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#1E70B8] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-[#1E70B8] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Main Article Content */}
            <main className="lg:col-span-8 space-y-8">
              {/* Featured Image */}
              {selectedPost.featuredImage && (
                <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                  <img
                    src={selectedPost.featuredImage}
                    alt={selectedPost.featuredImageAlt || selectedPost.title}
                    width={800}
                    height={450}
                    className="w-full h-auto max-h-[420px] object-cover"
                    loading="eager"
                    decoding="async"
                  />
                  {selectedPost.featuredImageAlt && (
                    <div className="px-4 py-2 bg-slate-100 text-slate-500 text-xs italic border-t border-slate-200">
                      {selectedPost.featuredImageAlt}
                    </div>
                  )}
                </div>
              )}

              {/* Introduction Box */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs text-base text-slate-800 leading-relaxed font-normal">
                {linkifyText(selectedPost.content.introduction, getBlogPostNavSlug(selectedPost), onNavigate, 2)}
              </div>

              {/* Sections */}
              {selectedPost.content.sections.map((section, sIdx) => (
                <div key={sIdx} className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                    {section.heading}
                  </h2>
                  <div className="space-y-3 text-slate-700 leading-relaxed text-sm sm:text-base">
                    {section.body.map((b, bIdx) => (
                      <p key={bIdx}>{linkifyText(b, getBlogPostNavSlug(selectedPost), onNavigate, 3)}</p>
                    ))}
                  </div>

                  {section.bulletPoints && (
                    <ul className="space-y-2.5 my-3 text-sm sm:text-base text-slate-700">
                      {section.bulletPoints.map((bp, bpIdx) => (
                        <li key={bpIdx} className="flex items-start gap-2.5">
                          <CheckCircle className="w-5 h-5 text-[#1E70B8] shrink-0 mt-0.5" />
                          <span>{linkifyText(bp, getBlogPostNavSlug(selectedPost), onNavigate, 2)}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.subsections && section.subsections.length > 0 && (
                    <div className="space-y-5 pt-2">
                      {section.subsections.map((sub, subIdx) => (
                        <div key={subIdx} className="space-y-2.5 border-l-2 border-[#1E70B8]/25 pl-4">
                          <h3 className="text-base sm:text-lg font-bold text-slate-900 font-display">
                            {sub.heading}
                          </h3>
                          <div className="space-y-2.5 text-slate-700 leading-relaxed text-sm sm:text-base">
                            {sub.body.map((sb, sbIdx) => (
                              <p key={sbIdx}>{linkifyText(sb, getBlogPostNavSlug(selectedPost), onNavigate, 2)}</p>
                            ))}
                          </div>
                          {sub.bulletPoints && (
                            <ul className="space-y-2 my-2 text-sm sm:text-base text-slate-700">
                              {sub.bulletPoints.map((sbp, sbpIdx) => (
                                <li key={sbpIdx} className="flex items-start gap-2.5">
                                  <CheckCircle className="w-4 h-4 text-[#1E70B8] shrink-0 mt-1" />
                                  <span>{linkifyText(sbp, getBlogPostNavSlug(selectedPost), onNavigate, 2)}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.image && (
                    <figure className="my-5 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                      <img
                        src={section.image.src}
                        alt={section.image.alt}
                        width={800}
                        height={447}
                        className="w-full h-auto max-h-80 object-cover"
                        loading="lazy"
                        decoding="async"
                      />
                      {section.image.caption && (
                        <figcaption className="p-3 text-xs text-slate-600 bg-slate-50 border-t border-slate-200 italic">
                          {section.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {section.keyTakeaways && (
                    <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80 mt-4 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-amber-900">
                        Key Takeaway:
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                        {section.keyTakeaways.map((kt, kIdx) => (
                          <li key={kIdx} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{kt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* FAQs Section if present */}
              {selectedPost.content.faqs && selectedPost.content.faqs.length > 0 && (
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E70B8]">
                    <span>Quick Answers</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
                    Frequently Asked Questions
                  </h2>
                  <div className="space-y-4 divide-y divide-slate-100">
                    {selectedPost.content.faqs.map((faq, fIdx) => (
                      <div key={fIdx} className={fIdx > 0 ? "pt-4" : ""}>
                        <h3 className="text-base font-bold text-slate-900 mb-1.5">
                          {faq.question}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {linkifyText(faq.answer, getBlogPostNavSlug(selectedPost), onNavigate, 2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Verified External References if present */}
              {selectedPost.content.references && selectedPost.content.references.length > 0 && (
                <div className="bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 space-y-3">
                  <h2 className="text-lg font-bold text-slate-900 font-display">
                    Verified Technical &amp; Local References
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-700">
                    {selectedPost.content.references.map((ref, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2">
                        <ExternalLink className="w-4 h-4 text-[#1E70B8] shrink-0 mt-0.5" />
                        <span>
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#1E70B8] hover:text-[#0F2942] underline underline-offset-2"
                          >
                            {ref.source}: {ref.title}
                          </a>
                          {ref.note ? <span className="text-slate-600"> — {ref.note}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Conclusion and Urgent Call to Action */}
              <div className="p-6 sm:p-8 rounded-2xl bg-[#0F2942] text-white space-y-4 shadow-lg">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  <span>{selectedPost.content.cta?.heading || 'Spring Valley Diagnostic Team Conclusion'}</span>
                </div>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {linkifyText(selectedPost.content.conclusion, getBlogPostNavSlug(selectedPost), onNavigate, 2)}
                </p>
                {selectedPost.content.cta?.body && (
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedPost.content.cta.body}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={PHONE_HREF}
                    className="px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors shadow-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call 24/7: {PHONE_NUMBER}</span>
                  </a>
                  {selectedPost.content.cta ? (
                    <a
                      href={`/${selectedPost.content.cta.targetSlug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedPost(null);
                        onNavigate(selectedPost.content.cta!.targetSlug);
                      }}
                      className="px-6 py-3.5 bg-[#1E70B8] hover:bg-[#195e9c] text-white font-semibold text-sm rounded-xl flex items-center justify-center gap-2 transition-colors no-underline"
                    >
                      <span>{selectedPost.content.cta.buttonLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedPost(null);
                        onNavigate('contact');
                      }}
                      className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm rounded-xl border border-white/20 transition-colors"
                    >
                      Contact & Location Details
                    </button>
                  )}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Tags:
                </span>
                {selectedPost.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              {/* Reciprocal Internal Cross-Links (Prevents Orphan Pages) */}
              <div className="mt-12 pt-8 border-t border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-2 font-display">
                  Explore More Diagnostic & Prevention Guides
                </h2>
                <p className="text-xs text-slate-500 mb-6">
                  Recommended reading from our leak detection specialists serving Spring Valley &amp; Las Vegas, NV:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[...BLOG_POSTS]
                    .filter((p) => p.id !== selectedPost.id)
                    .sort((a, b) => (a.category === selectedPost.category ? -1 : 0) - (b.category === selectedPost.category ? -1 : 0))
                    .slice(0, 4)
                    .map((other) => (
                    <a
                      key={other.id}
                      href={getBlogPostUrlPath(other)}
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedPost(other);
                        onNavigate(getBlogPostNavSlug(other));
                      }}
                      className="p-4 rounded-xl border border-slate-200 hover:border-[#1E70B8] hover:bg-white transition-all group block no-underline bg-slate-50/60"
                    >
                      <div className="text-[10px] font-bold text-amber-700 uppercase tracking-wider mb-1">
                        {other.category}
                      </div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-[#1E70B8] transition-colors leading-snug line-clamp-2">
                        {other.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-2 flex items-center justify-between">
                        <span>{other.readTime}</span>
                        <span className="text-[#1E70B8] font-semibold flex items-center gap-1">
                          Read Guide <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </main>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Emergency Call Box */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E70B8]">
                  <Droplets className="w-4 h-4 text-[#1E70B8]" />
                  <span>24/7 Leak Assistance</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900 font-display">
                  Have an Active Leak in Spring Valley?
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Don't let hidden moisture damage your slab, flooring, or foundation. Connect 24/7 with NSCB-licensed specialists serving Spring Valley &amp; Las Vegas, NV.
                </p>
                <a
                  href={PHONE_HREF}
                  className="w-full py-3 bg-[#0F2942] hover:bg-[#1E70B8] text-white font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-xs transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>{PHONE_NUMBER}</span>
                </a>
              </div>

              {/* Core Service Pillars (Cluster -> Pillar Authority Links) */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-display">
                  Spring Valley Service Pillars
                </h3>
                <div className="space-y-2">
                  {[
                    { slug: 'slab-leak-detection', title: 'Slab Leak Detection & PEX Re-Routes' },
                    { slug: 'water-leak-detection', title: 'Water Leak Detection & PRV Checks' },
                    { slug: 'pool-leak-detection', title: 'Pool Hydrophone & Dye Testing' },
                    { slug: 'gas-leak-detection', title: 'Gas Leak & Southwest Gas Unlocks' },
                    { slug: 'underground-leak-detection', title: 'Underground Yard & Drip Mains' },
                  ].map((svc) => (
                    <a
                      key={svc.slug}
                      href={`/${svc.slug}/`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(svc.slug);
                      }}
                      className="flex items-center justify-between p-2.5 rounded-lg border border-slate-100 hover:border-[#1E70B8] hover:bg-slate-50 text-xs font-bold text-slate-800 hover:text-[#1E70B8] transition-colors no-underline"
                    >
                      <span>{svc.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Other Articles (Sidebar Inlinks) */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-display">
                  Related Leak Guides
                </h3>
                <div className="space-y-3">
                  {BLOG_POSTS.filter((p) => p.id !== selectedPost.id).map((other) => (
                    <a
                      key={other.id}
                      href={getBlogPostUrlPath(other)}
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedPost(other);
                        onNavigate(getBlogPostNavSlug(other));
                      }}
                      className="w-full text-left p-3 rounded-xl border border-slate-100 hover:border-[#1E70B8] hover:bg-slate-50 transition-colors group block no-underline"
                    >
                      <div className="text-xs font-bold text-slate-900 group-hover:text-[#1E70B8] line-clamp-2">
                        {other.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-between">
                        <span className="text-amber-700 font-semibold">{other.category}</span>
                        <span>{other.readTime}</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    );
  }

  // Blog Index View
  return (
    <article className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav aria-label="Breadcrumb" className="flex items-center text-xs text-slate-500 font-medium">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('');
              }}
              className="hover:text-[#1E70B8] transition-colors"
            >
              Home
            </a>
            <span className="mx-2 text-slate-300">/</span>
            <span className="text-slate-900 font-semibold" aria-current="page">
              Leak Detection Blog & Knowledge Base
            </span>
          </nav>
        </div>
      </div>

      {/* Header Banner */}
      <header className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-bold border border-amber-200/80 mb-3 font-display">
              <BookOpen className="w-3.5 h-3.5 text-amber-600" />
              <span>Spring Valley Leak Knowledge Base</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight mb-4 font-display">
              Leak Detection Guides &amp; Expert Prevention Tips
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Technical insights, DIY diagnostic procedures, and emergency safety protocols for water, gas, slab, and swimming pool leaks in Spring Valley and Las Vegas, Nevada.
            </p>
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-slate-100">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#0F2942] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search articles or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#1E70B8] focus:bg-white transition-colors"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Blog Cards Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">
        {/* Core Topic Cluster Service Pillars Strip */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 font-display">
              Explore Core Spring Valley Leak Detection Services
            </h2>
            <a
              href="/how-it-works/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('how-it-works');
              }}
              className="text-xs font-bold text-[#1E70B8] hover:underline flex items-center gap-1"
            >
              <span>See Our 5-Step Diagnostic Process</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {[
              { slug: 'water-leak-detection', label: 'Water Leaks' },
              { slug: 'slab-leak-detection', label: 'Slab Leaks' },
              { slug: 'gas-leak-detection', label: 'Gas Leaks' },
              { slug: 'pool-leak-detection', label: 'Pool & Spa Leaks' },
              { slug: 'underground-leak-detection', label: 'Yard & Drip Mains' },
              { slug: 'emergency-leak-repair', label: '24/7 Emergency' },
            ].map((item) => (
              <a
                key={item.slug}
                href={`/${item.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.slug);
                }}
                className="px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-[#0F2942] border border-slate-200 hover:border-[#0F2942] text-xs font-bold text-slate-800 hover:text-white transition-colors flex items-center justify-between gap-1.5 no-underline"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
              </a>
            ))}
          </div>
        </section>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 p-8">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h2 className="text-lg font-bold text-slate-800">No articles found</h2>
            <p className="text-sm text-slate-500 mt-1">Try adjusting your search terms or category filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 bg-[#0F2942] text-white text-xs font-semibold rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <a
                key={post.id}
                href={getBlogPostUrlPath(post)}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col group cursor-pointer block no-underline text-inherit"
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedPost(post);
                  onNavigate(getBlogPostNavSlug(post));
                }}
              >
                {/* Thumbnail Image */}
                {post.featuredImage && (
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={post.featuredImage}
                      alt={post.featuredImageAlt || post.title}
                      width={400}
                      height={192}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-xs text-amber-900 font-semibold text-xs shadow-xs border border-amber-200/60">
                        {post.category}
                      </span>
                    </div>
                  </div>
                )}

                {/* Category & Badge Bar */}
                <div className="p-6 pb-3 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                {/* Article Info */}
                <div className="px-6 flex-1 flex flex-col">
                  <h2 className="text-lg font-bold text-slate-950 font-display group-hover:text-[#1E70B8] transition-colors leading-snug mb-3">
                    {post.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3 flex-1">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {post.tags.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[11px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded border border-slate-100"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{post.date}</span>
                  <span className="font-bold text-[#1E70B8] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Bottom Fast Action Banner */}
        <section className="mt-16 p-8 rounded-2xl bg-linear-to-br from-[#0F2942] to-slate-900 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 font-display">
              Direct Local Assistance
            </span>
            <h2 className="text-2xl font-bold font-display">
              Suspect an Active Leak on Your Property?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Don't wait for moisture to damage foundations or spike your utility bills. Speak directly with our 24/7 Spring Valley dispatch desk today.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={PHONE_HREF}
              className="w-full sm:w-auto px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <Phone className="w-4 h-4 text-slate-950" />
              <span>Call {PHONE_NUMBER}</span>
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-medium text-sm rounded-xl border border-white/20 transition-colors"
            >
              Contact & Location Info
            </button>
          </div>
        </section>
      </main>
    </article>
  );
};

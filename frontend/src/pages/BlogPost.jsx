import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, ArrowLeft, Tag, Share2, Phone } from 'lucide-react';
import { fallbackPosts } from './Blog';
import Seo from '../components/Seo';
import { buildCanonical, toAbsoluteUrl } from '../seo';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const BlogPost = () => {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        // Try to load from blog listing endpoint
        const res = await axios.get(`${API_BASE_URL}/api/cms/blogs`);
        const allPosts = res.data.length > 0 ? res.data : fallbackPosts;
        const found = allPosts.find(p => p.id === postId);
        setPost(found || null);
        setRelated(allPosts.filter(p => p.id !== postId).slice(0, 3));
      } catch {
        // Use fallback
        const found = fallbackPosts.find(p => p.id === postId);
        setPost(found || null);
        setRelated(fallbackPosts.filter(p => p.id !== postId).slice(0, 3));
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [postId]);

  if (loading) {
    return (
      <div className="pt-32 flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pt-32 text-center py-20 bg-secondary min-h-screen">
        <Seo
          title="Article Not Found | Hotel Green"
          description="The requested blog article could not be found. Browse all articles in the Hotel Green journal."
          path="/blog"
          noindex={true}
        />
        <h2 className="text-3xl font-luxury text-accent mb-4">Article Not Found</h2>
        <Link to="/blog" className="btn-luxury">← Back to Journal</Link>
      </div>
    );
  }

  const cleanText = (text = '') => text.replace(/<[^>]*>?/gm, '').trim();
  const postDescription = post.seoDesc || cleanText(post.content).slice(0, 155);
  const postSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle || post.title,
    description: postDescription,
    image: [toAbsoluteUrl(post.image)],
    datePublished: post.createdAt,
    dateModified: post.updatedAt || post.createdAt,
    author: {
      '@type': 'Person',
      name: post.author || 'Hotel Green Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Hotel Green',
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl('/favicon.svg'),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': buildCanonical(`/blog/${post.id}`),
    },
  };

  const formattedDate = new Date(post.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric', month: 'long', year: 'numeric'
  });

  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title={`${post.seoTitle || post.title} | Hotel Green`}
        description={postDescription}
        path={`/blog/${post.id}`}
        image={post.image}
        type="article"
        keywords="hotel blog article, hotel green journal, hospitality insights"
        structuredData={postSchema}
      />

      {/* Hero Image */}
      <div className="relative w-full h-[60vh] overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-accent/40 via-accent/20 to-accent/80" />
        <div className="absolute bottom-0 left-0 right-0 p-10 max-w-5xl mx-auto">
          <div className="flex items-center gap-4 text-xs text-gray-300 mb-5">
            <Link to="/blog" className="hover:text-primary transition-colors">Journal</Link>
            <span>›</span>
            <span className="text-primary line-clamp-1">{post.title}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-luxury text-white leading-tight max-w-4xl">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-16">

          {/* Article body — 2/3 width */}
          <div className="lg:col-span-2">

            {/* Meta bar */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 pb-8 mb-8 border-b border-gray-200">
              <span className="flex items-center gap-2">
                <User size={15} className="text-primary" /> {post.author || 'Hotel Green Team'}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={15} className="text-primary" /> {formattedDate}
              </span>
              <button
                onClick={() => navigator.share?.({ title: post.title, url: window.location.href })}
                className="flex items-center gap-2 text-primary hover:underline ml-auto"
              >
                <Share2 size={14} /> Share
              </button>
            </div>

            {/* Content — SEO rich text */}
            <div className="prose prose-lg max-w-none">
              {/* Render content paragraphs */}
              {post.content.split('\n').filter(Boolean).map((para, i) => (
                <p key={i} className="text-gray-700 font-light leading-relaxed text-lg mb-6">
                  {para}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-12 pt-8 border-t border-gray-200 flex flex-wrap gap-3">
              <Tag size={14} className="text-primary mt-0.5" />
              {['Hotel Green', 'Luxury Hotel', 'Events', 'Dining', 'Weddings'].map(tag => (
                <span key={tag} className="bg-secondary border border-gray-200 text-gray-500 text-xs px-4 py-1.5 rounded-full hover:border-primary hover:text-primary transition-colors cursor-default">
                  {tag}
                </span>
              ))}
            </div>

            {/* Author card */}
            <div className="mt-12 flex items-center gap-6 bg-white p-8 border border-gray-100 shadow-sm rounded-sm">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-luxury shrink-0">
                {(post.author || 'H')[0]}
              </div>
              <div>
                <h4 className="font-bold text-accent text-sm uppercase tracking-widest mb-1">Written by {post.author || 'Hotel Green Team'}</h4>
                <p className="text-gray-500 text-sm font-light">
                  The Hotel Green editorial team brings you curated insights on luxury hospitality, dining, and event planning.
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 bg-accent text-white p-10 text-center">
              <h3 className="text-2xl font-luxury mb-4">Plan Your Perfect Visit</h3>
              <p className="text-gray-300 mb-8 font-light">Let our team help you create an unforgettable experience.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-luxury px-10 py-4 text-sm">Enquire Now</Link>
                <a href="tel:+919876543210" className="flex items-center justify-center gap-2 border border-white/30 text-white px-10 py-4 font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-accent transition-all">
                  <Phone size={16} /> Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Sidebar — 1/3 width */}
          <aside className="lg:col-span-1 space-y-8 self-start sticky top-28">

            {/* SEO info card */}
            {(post.seoTitle || post.seoDesc) && (
              <div className="bg-white border border-gray-100 p-6 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-4 pb-3 border-b border-gray-100">
                  About This Article
                </h4>
                {post.seoTitle && (
                  <div className="mb-3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">SEO Title</p>
                    <p className="text-sm text-gray-700 font-light">{post.seoTitle}</p>
                  </div>
                )}
                {post.seoDesc && (
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Meta Description</p>
                    <p className="text-sm text-gray-600 font-light italic">{post.seoDesc}</p>
                  </div>
                )}
              </div>
            )}

            {/* Related Posts */}
            {related.length > 0 && (
              <div className="bg-white border border-gray-100 p-6 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-widest text-accent mb-6 pb-3 border-b border-gray-100">
                  More Articles
                </h4>
                <div className="space-y-6">
                  {related.map(rel => (
                    <Link key={rel.id} to={`/blog/${rel.id}`} className="group flex gap-4 items-start">
                      <img src={rel.image} alt={rel.title} className="w-16 h-16 object-cover rounded-sm shrink-0 group-hover:opacity-80 transition-opacity" />
                      <div>
                        <h5 className="text-sm font-medium text-accent group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                          {rel.title}
                        </h5>
                        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1.5">
                          <Calendar size={11} className="text-primary" />
                          {new Date(rel.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Contact */}
            <div className="bg-primary text-white p-8 text-center">
              <h4 className="font-luxury text-2xl mb-3">Got Questions?</h4>
              <p className="text-white/80 text-sm mb-6 font-light">Our team is ready to assist you 24/7.</p>
              <a href="tel:+919876543210" className="w-full flex items-center justify-center gap-2 bg-white text-accent font-bold uppercase tracking-widest text-xs py-3 hover:bg-accent hover:text-white transition-all">
                <Phone size={15} /> Call Now
              </a>
            </div>
          </aside>
        </div>

        {/* Back link */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <Link to="/blog" className="flex items-center gap-3 text-gray-500 hover:text-accent transition-colors text-sm group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to Journal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;

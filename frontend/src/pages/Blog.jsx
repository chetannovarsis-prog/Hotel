import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import Seo from '../components/Seo';
import { buildCanonical, toAbsoluteUrl } from '../seo';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const fallbackPosts = [
  {
    id: 'default-1',
    title: 'Top 5 Wedding Trends for 2026 in India',
    author: 'Hotel Green Team',
    createdAt: '2026-03-15T00:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    content: 'From sustainable floral decor to live dhol performances, Indian weddings in 2026 are louder, grander, and more personal than ever. Discover the top trends shaping luxury celebrations this season — and how Hotel Green can bring them all together for your big day.',
    seoTitle: 'Top Wedding Trends 2026 India | Hotel Green',
    seoDesc: 'Discover the top 5 Indian wedding trends for 2026 and how to host the perfect grand celebration at Hotel Green.',
  },
  {
    id: 'default-2',
    title: 'Why Sky Mahal is the Preferred Corporate Venue',
    author: 'Hotel Green Team',
    createdAt: '2026-04-02T00:00:00.000Z',
    image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800',
    content: 'When productivity meets luxury, the setting matters. Our Raj Sabha hall and Sky Mahal banquet space have hosted government meetings, training workshops, and high-stakes corporate summits. Learn why business leaders choose Hotel Green for their corporate events.',
    seoTitle: 'Best Corporate Event Venue | Hotel Green',
    seoDesc: 'Discover why Hotel Green\'s Sky Mahal and Raj Sabha are the most sought-after corporate meeting and conference venues in the region.',
  },
  {
    id: 'default-3',
    title: 'A Culinary Journey: The Flavors of Swad Mahal',
    author: 'Chef Team, Swad Mahal',
    createdAt: '2026-04-20T00:00:00.000Z',
    image: '/assets/food-spread.png',
    content: 'Behind every great dish is a story steeped in tradition and innovation. At Swad Mahal, our master chefs honor the rich legacy of Indian regional cuisines — from slow-cooked Dum Biryani to creamy Dal Makhani. Join us for a behind-the-scenes look at what makes our kitchen special.',
    seoTitle: 'Best Indian Restaurant at Hotel Green | Swad Mahal',
    seoDesc: 'Experience the authentic flavors of Swad Mahal — Hotel Green\'s signature restaurant serving Indian, Mughlai, and continental cuisines.',
  },
  {
    id: 'default-4',
    title: 'Hosting Outdoor Events: What You Need to Know',
    author: 'Hotel Green Team',
    createdAt: '2026-05-01T00:00:00.000Z',
    image: '/assets/outdoor-catering.png',
    content: 'Planning a grand outdoor event with 500–1000 guests? From lawn setup to coordinated catering, logistics can be overwhelming. Our expert event team walks you through everything you need to plan a seamless outdoor celebration — whether at Lotus Garden, Royal Garden, or your own venue.',
    seoTitle: 'Outdoor Event & Wedding Catering | Hotel Green',
    seoDesc: 'Expert tips for hosting large outdoor events and weddings. Hotel Green provides premium catering for venues like Lotus Garden and Royal Garden.',
  },
];

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const cleanText = (text = '') => text.replace(/<[^>]*>?/gm, '').trim();
  const truncate = (text = '', max = 155) => (text.length > max ? `${text.slice(0, max - 3)}...` : text);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/cms/blogs`);
        const data = response.data;
        setPosts(data.length > 0 ? data : fallbackPosts);
      } catch {
        setPosts(fallbackPosts);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const [featured, ...rest] = posts;

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Hotel Green Journal',
    url: buildCanonical('/blog'),
    description: 'News, insights, and stories from Hotel Green on luxury stays, events, dining, and catering.',
    blogPost: posts.slice(0, 10).map((post) => ({
      '@type': 'BlogPosting',
      headline: post.seoTitle || post.title,
      description: truncate(post.seoDesc || cleanText(post.content)),
      datePublished: post.createdAt,
      author: {
        '@type': 'Person',
        name: post.author || 'Hotel Green Team',
      },
      image: toAbsoluteUrl(post.image),
      url: buildCanonical(`/blog/${post.id}`),
    })),
  };

  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="Blog & Journal | Hotel Green"
        description="Read Hotel Green's latest stories on luxury weddings, events, dining, rooms, and hospitality trends."
        path="/blog"
        image={featured?.image || '/assets/food-spread.webp'}
        keywords="hotel blog, wedding trends, event planning, luxury hotel insights"
        structuredData={blogSchema}
      />

      {/* Hero */}
      <section className="bg-accent pt-32 pb-24 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-4" data-aos="fade-up">Hotel Green</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6" data-aos="fade-down">Our Journal</h1>
          <p className="text-gray-300 font-light max-w-2xl text-lg leading-relaxed" data-aos="fade-up">
            News, insights, tips, and stories — straight from our kitchens, banquets, and event floors.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <>
          {/* Featured Post — large card like Harikrushna reference */}
          {featured && (
            <section className="py-16 max-w-7xl mx-auto px-6" data-aos="fade-up">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                <BookOpen size={14} /> Featured Article
              </p>
              <Link to={`/blog/${featured.id}`}>
                <motion.article
                  whileHover={{ y: -4 }}
                  className="group grid lg:grid-cols-2 gap-0 bg-white shadow-xl hover:shadow-2xl transition-all duration-700 overflow-hidden"
                >
                  <div className="relative h-80 lg:h-auto overflow-hidden">
                    <img
                      src={featured.image}
                      alt={featured.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/10 lg:bg-none" />
                  </div>
                  <div className="p-10 lg:p-14 flex flex-col justify-center">
                    <span className="bg-primary text-white text-[9px] font-bold px-4 py-1.5 uppercase tracking-[2px] self-start mb-6 shadow-md">
                      Featured
                    </span>
                    <h2 className="text-2xl md:text-3xl font-luxury text-accent mb-5 group-hover:text-primary transition-colors leading-snug">
                      {featured.title}
                    </h2>
                    <p className="text-gray-500 text-sm font-light leading-relaxed mb-8 line-clamp-3">
                      {cleanText(featured.content).substring(0, 200)}...
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6 text-xs text-gray-400">
                        <span className="flex items-center gap-2"><User size={14} className="text-primary" /> {featured.author}</span>
                        <span className="flex items-center gap-2">
                          <Calendar size={14} className="text-primary" />
                          {new Date(featured.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                      </div>
                      <span className="text-primary font-bold text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                        Read More <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            </section>
          )}

          {/* Blog Grid — Harikrushna card style */}
          {rest.length > 0 && (
            <section className="pb-24 max-w-7xl mx-auto px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                  {rest.map((post, i) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      data-aos="fade-up"
                      data-aos-delay={i * 100}
                    >
                      <Link to={`/blog/${post.id}`}>
                        <article className="group bg-white shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden cursor-pointer h-full flex flex-col">
                          {/* Image */}
                          <div className="relative h-60 overflow-hidden">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                          </div>

                          {/* Content */}
                          <div className="p-8 flex-grow flex flex-col">
                            <h2 className="text-xl font-luxury text-accent mb-4 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                              {post.title}
                            </h2>
                            <p className="text-gray-500 text-sm font-light leading-relaxed mb-6 line-clamp-3 flex-grow">
                              {cleanText(post.content).substring(0, 140)}...
                            </p>

                            <div className="pt-5 border-t border-gray-100 flex items-center justify-between">
                              <div className="text-xs text-gray-400 flex items-center gap-2">
                                <Calendar size={13} className="text-primary" />
                                {new Date(post.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                              </div>
                              <span className="text-primary font-bold text-[11px] uppercase tracking-widest flex items-center gap-1.5 group-hover:gap-3 transition-all">
                                Read More »
                              </span>
                            </div>
                          </div>
                        </article>
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default Blog;

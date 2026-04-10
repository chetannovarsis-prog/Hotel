import { useState, useEffect } from 'react';
import axios from 'axios';


const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fallbackPosts = [
    {
      id: 'default-1',
      title: 'Top 5 Wedding Trends for 2026',
      createdAt: '2026-03-15T00:00:00.000Z',
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
      content: 'From sustainable decor to tech-integrated ceremonies, discover what is trending in the luxury wedding world.'
    },
    {
      id: 'default-2',
      title: 'Choosing the Perfect Venue for Corporate Meetings',
      createdAt: '2026-04-02T00:00:00.000Z',
      image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800',
      content: 'Productivity meets luxury. Learn why Sky Mahal is the preferred choice for business leaders.'
    },
    {
      id: 'default-3',
      title: 'A Culinary Journey: The Flavors of Swad Mahal',
      createdAt: '2026-04-20T00:00:00.000Z',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800',
      content: 'Explore the secret recipes and master techniques behind our signature dishes.'
    }
  ];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/cms/blogs`);
        if (response.data && response.data.length > 0) {
          setPosts(response.data);
        } else {
          setPosts(fallbackPosts);
        }
      } catch (error) {
        console.error('Failed to fetch blogs', error);
        setPosts(fallbackPosts);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [API_BASE_URL]);

  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="bg-accent py-20 text-white text-center">
        <h1 className="text-5xl font-luxury mb-4" data-aos="fade-down">Our Journal</h1>
        <p className="text-primary tracking-[0.3em] uppercase text-sm" data-aos="fade-up">News, Insights & Stories</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 min-h-[400px]">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.map((post, i) => (
              <article key={post.id} className="group cursor-pointer" data-aos="fade-up" data-aos-delay={i*100}>
                <div className="relative h-72 overflow-hidden mb-6 rounded-sm">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">
                    {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
                <h2 className="text-2xl font-luxury text-accent mb-4 group-hover:text-primary transition-colors">{post.title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.content.replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                </p>
                <button className="text-primary font-bold text-xs uppercase tracking-widest hover:underline">Read Story →</button>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Blog;

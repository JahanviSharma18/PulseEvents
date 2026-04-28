export const blogs = [
  {
    id: "blog-1",
    title: "Top 10 Events to Attend This Month",
    slug: "top-10-events-to-attend-this-month",
    date: "May 1, 2026",
    author: "Sarah Jenkins",
    excerpt: "Discover the hottest concerts, workshops, and college fests happening in your city this month. Don't miss out on these epic experiences.",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1170&q=80",
    content: "Content starts here..."
  },
  {
    id: "blog-2",
    title: "How to Choose the Perfect Event for Your Weekend",
    slug: "how-to-choose-the-perfect-event",
    date: "May 5, 2026",
    author: "Mike Thompson",
    excerpt: "Torn between a tech workshop and an indie rock concert? We break down how to decide what event matches your weekend vibe.",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1170&q=80",
    content: "Content starts here..."
  },
  {
    id: "blog-3",
    title: "The Ultimate Guide to Surviving College Fests",
    slug: "ultimate-guide-college-fests",
    date: "May 10, 2026",
    author: "Jessica Lee",
    excerpt: "From staying hydrated to making sure you see the main acts, here are our top tips for having the best college fest experience.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1170&q=80",
    content: "Content starts here..."
  }
];

export const getBlogBySlug = (slug) => blogs.find(blog => blog.slug === slug);

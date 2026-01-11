import "./Blogs.css";

const blogData = [
  {
    id: 1,
    image: "/images/blog1.png",
    title: "Web Development Focus",
    description:
      "Make your site mobile ready and SEO smart in 2025, Don't fall behind.",
  },
  {
    id: 2,
    image: "/images/blog2.png",
    title: "SEO Focus",
    description:
      "Own your local search space with smart SEO moves tailored for small businesses.",
  },
  {
    id: 3,
    image: "/images/blog3.png",
    title: "Digital Marketing Focus",
    description:
      "Your guide to building a smart, scalable marketing strategy that actually works.",
  },
];

const Blogs = () => {
  return (
    <section className="blogs">
      <div className="blogs__header">
        <h2>Our Recent Blogs</h2>
        <p>
          We put your ideas and thus your wishes in the form of a unique web
          project that inspires you and your customers.
        </p>
      </div>

      <div className="blogs__grid">
        {blogData.map((blog) => (
          <div className="blog-card" key={blog.id}>
            <img
              src={blog.image}
              alt={blog.title}
              className="blog-card__image"
            />

            <div className="blog-card__content">
              <h3>{blog.title}</h3>
              <p>{blog.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blogs;

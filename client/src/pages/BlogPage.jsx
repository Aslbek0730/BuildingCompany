import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/blog");
        setPosts(res.data);
      } catch (err) {
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("blog.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        <p className="eyebrow">{t("blog.eyebrow")}</p>
        <h1>{t("blog.title")}</h1>
        <div className="grid grid-3">
          {loading && <div className="card">{t("common.loadingPosts")}</div>}
          {!loading && posts.length === 0 && <div className="card">{t("common.noPosts")}</div>}
          {posts.map((post) => (
            <div key={post._id} className="card service-card">
              <span className="tag">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt || t("blog.excerptFallback")}</p>
              <Link className="button outline" to={`/blog/${post.slug}`}>{t("common.readMore")}</Link>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};

export default BlogPage;

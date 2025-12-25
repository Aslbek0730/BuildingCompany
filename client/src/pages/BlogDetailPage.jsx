import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import api from "../api/client.js";
import { resolveImageUrl } from "../utils/resolveImage.js";
import { useLanguage } from "../context/LanguageContext.jsx";

const BlogDetailPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get(`/blog/${slug}`);
        setPost(res.data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  return (
    <motion.div className="page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Helmet>
        <title>{t("blogDetail.metaTitle")}</title>
      </Helmet>
      <section className="container section">
        {loading && <div className="card">{t("common.loading")}</div>}
        {!loading && !post && <div className="card">{t("blogDetail.notFound")}</div>}
        {post && (
          <div className="card">
            <span className="tag">{post.category}</span>
            <h1>{post.title}</h1>
            {post.coverImage && <img src={resolveImageUrl(post.coverImage)} alt={post.title} />}
            <p>{post.content}</p>
            <div className="grid grid-3" style={{ marginTop: 24 }}>
              <div className="card soft">
                <h4>{t("blogDetail.recommended")}</h4>
                <p>{t("blogDetail.recommendedItems")[0]}</p>
              </div>
              <div className="card soft">
                <h4>{t("blogDetail.recommended")}</h4>
                <p>{t("blogDetail.recommendedItems")[1]}</p>
              </div>
              <div className="card soft">
                <h4>{t("blogDetail.recommended")}</h4>
                <p>{t("blogDetail.recommendedItems")[2]}</p>
              </div>
            </div>
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default BlogDetailPage;

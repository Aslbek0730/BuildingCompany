import { useEffect, useState } from "react";
import api from "../../api/client.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const emptyForm = {
  title: "",
  slug: "",
  category: "",
  excerpt: "",
  content: "",
  coverImage: ""
};

const AdminBlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const { t } = useLanguage();

  const loadPosts = async () => {
    const res = await api.get("/blog");
    setPosts(res.data);
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("images", file);
    const res = await api.post("/uploads", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    setForm((prev) => ({ ...prev, coverImage: res.data.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    if (editingId) {
      await api.put(`/blog/${editingId}`, payload);
    } else {
      await api.post("/blog", payload);
    }
    setForm(emptyForm);
    setEditingId(null);
    loadPosts();
  };

  const handleEdit = (post) => {
    setEditingId(post._id);
    setForm({
      title: post.title,
      slug: post.slug,
      category: post.category,
      excerpt: post.excerpt || "",
      content: post.content,
      coverImage: post.coverImage || ""
    });
  };

  const handleDelete = async (id) => {
    await api.delete(`/blog/${id}`);
    loadPosts();
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <h3>{editingId ? t("admin.postFormTitleEdit") : t("admin.postFormTitleNew")}</h3>
        <form className="form" onSubmit={handleSubmit}>
          <input className="input" name="title" placeholder={t("admin.form.title")} value={form.title} onChange={handleChange} />
          <input className="input" name="slug" placeholder={t("admin.form.slug")} value={form.slug} onChange={handleChange} />
          <input className="input" name="category" placeholder={t("admin.form.category")} value={form.category} onChange={handleChange} />
          <input className="input" name="excerpt" placeholder={t("admin.form.excerpt")} value={form.excerpt} onChange={handleChange} />
          <textarea name="content" rows="6" placeholder={t("admin.form.content")} value={form.content} onChange={handleChange} />
          <label>
            {t("admin.form.coverImage")}
            <input type="file" onChange={handleUpload} />
          </label>
          <button className="button" type="submit">{editingId ? t("common.update") : t("common.create")}</button>
        </form>
      </div>
      <div className="card">
        <h3>{t("admin.stats.posts")}</h3>
        {posts.map((post) => (
          <div key={post._id} style={{ marginBottom: 16 }}>
            <strong>{post.title}</strong>
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button className="button outline" type="button" onClick={() => handleEdit(post)}>{t("common.edit")}</button>
              <button className="button outline" type="button" onClick={() => handleDelete(post._id)}>{t("common.delete")}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBlogPage;

export const uploadImages = async (req, res) => {
  const files = req.files || [];
  const paths = files.map((file) => `/uploads/${file.filename}`);
  res.status(201).json({ files: paths });
};

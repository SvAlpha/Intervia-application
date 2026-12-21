import multer from "multer";


  const upload_file = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 },
});


export { upload_file };

import multer from "multer";

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, "uploads/");
  },

  filename: function (req, file, callback) {
    const fileName = Date.now() + "-" + file.originalname;

    callback(null, fileName);
  },
});

const upload = multer({
  storage: storage,
});

export default upload;
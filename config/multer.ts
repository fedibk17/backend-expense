// config/multer.ts
import multer from "multer";
import path from "path";
import fs from "fs";

// Créer le dossier s'il n'existe pas
const uploadDir = "uploads/avatars";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  // Dossier de destination
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },

  // Renommer le fichier pour éviter les doublons
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const uniqueName = `${req.params.id}-${Date.now()}${ext}`;
    cb(null, uniqueName);  // ex: 664abc123-1716900000000.jpg
  },
});

// Validation type & taille
const fileFilter = (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
  const allowed = ["image/jpeg", "image/png", "image/webp"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Format non supporté. JPG, PNG ou WEBP seulement"));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB max
});
import { Request, Response } from "express";
import { User } from "../models/users";
import multer from "multer";

export const uploadImage = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Aucune image fournie" });
    }

    const imageUrl = `/uploads/avatars/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { avatar: imageUrl },
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    res.json({
      message: "Image uploadée avec succès",
      avatar: imageUrl,
      user,
    });

  } catch (error: any) {
    if (error instanceof multer.MulterError) {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: error.message || "Erreur serveur" });
  }
};
import { Request, Response } from "express";
import { Category } from "../models/categorie";

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, icon, color, isDefault } = req.body;
    const userId = req.user?.id;

    if (!userId) return res.status(401).json({ message: "Unauthorized" });
    if (!name) return res.status(400).json({ message: "Name is required" });

    const category = new Category({ userId, name, icon, color, isDefault });
    const saved = await category.save();

    return res.status(201).json({ message: "Category created", data: saved });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};
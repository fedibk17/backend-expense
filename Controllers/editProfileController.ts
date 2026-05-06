import { Request, Response } from "express";
import { User } from "../models/users";
import { z } from "zod";

// 1. Define strict schema for allowed fields
const updateProfileSchema = z.object({
  name:     z.string().min(2).max(50).optional(),
  email:    z.string().email().optional(),
  bio:      z.string().max(300).optional(),
});

type UpdateProfileRequest = z.infer<typeof updateProfileSchema>;

// 2. Controller
export const updateProfile = async (
  req: Request<{ id: string }, {}, UpdateProfileRequest>,
  res: Response
) => {
  try {
    // 3. Ensure the requester can only edit their own profile
    if (req.user?.id !== req.params.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // 4. Validate & strip unknown fields
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
    }

    // 5. Handle email uniqueness if email is being changed
    if (parsed.data.email) {
      const existing = await User.findOne({ email: parsed.data.email });
      if (existing && existing._id.toString() !== req.params.id) {
        return res.status(409).json({ message: "Email already in use" });
      }
    }

    // 6. Only update fields that were actually sent
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: parsed.data },   // ← safer than spreading raw req.body
      { new: true, runValidators: true }
    ).select("-password -__v"); // 7. Never return sensitive fields

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Profile updated", user });

  } catch (error) {
    console.error("updateProfile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

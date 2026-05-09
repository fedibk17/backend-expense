import  Express, { Router }  from "express";
import verifyJWT from "../middleware/JWT";
import { updateProfile } from "../Controllers/editProfileController";
import { upload } from "../config/multer";
import { uploadImage } from "../Controllers/uploadController";

const router = Router(); 
router.patch("/edit/:id",verifyJWT,updateProfile);
router.put("/:id/avatar", verifyJWT, upload.single("avatar"), uploadImage);

export default router;
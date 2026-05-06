import  Express, { Router }  from "express";
import verifyJWT from "../middleware/JWT";
import { updateProfile } from "../Controllers/editProfileController";

const router = Router(); 
router.patch("/edit/:id",verifyJWT,updateProfile);


export default router;
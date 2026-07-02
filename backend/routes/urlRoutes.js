import express from "express";
import {addUrl,getAllUrls,redirectUrl} from "../controllers/urlController.js";
const router = express.Router();

router.post("/addUrl",addUrl);
router.get("/getAll",getAllUrls);
router.get("/redirect/:shortCode",redirectUrl);

export default router;
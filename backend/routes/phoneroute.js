import express from "express";
import multer from "multer";
import { addPhone, listPhone, removePhone } from "../controller/phonecontroller.js";

const phoneRouter = express.Router();

// image storage engine
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, "-"); // replace spaces with -
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({ storage });

// routes
phoneRouter.post("/add", upload.single("image"), addPhone);
phoneRouter.get("/list", listPhone);
phoneRouter.post("/remove", removePhone);



console.log("📂 phoneroute.js loaded"); // debug

export default phoneRouter;

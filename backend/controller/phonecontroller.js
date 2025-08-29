import { log } from "console";
import phoneModel from "../models/phonemodel.js";
import fs from "fs"


//Phone items

const addPhone = async (req, res) => {
    let image_filename = `${req.file.filename}`;

    const phone = new phoneModel({
        name: req.body.name,
        image: image_filename,
        serviceCharges: req.body.serviceCharges,
        category: req.body.category,
    })
    try {
        await phone.save();
        res.json({ success: true, message: "Phone Added" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

//All phone list

const listPhone = async (req, res) => {
      console.log("📡 listPhone route hit");  
    try {
        const phone = await phoneModel.find({});
        res.json({ success: true, data: phone })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}
// remove phone
const removePhone = async (req, res) => {
    try {
        const phone = await phoneModel.findById(req.body.id);
        fs.unlink(`uploads/${phone.image}`, () => { })

        await phoneModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Phone Removed" })
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

export { addPhone, listPhone, removePhone }

//multer.diskStorage({
//     destination: "uploads",
//     filename:(req,file,cb)=>{
//         return cb(null,`${Date.now()}${file.originalname}`)
//     }
// })
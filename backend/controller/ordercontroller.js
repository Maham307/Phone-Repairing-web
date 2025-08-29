import orderModel from "../models/orderModel.js";
import userModel from "../models/usermodel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// placing user model from frontend
const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:3000";
  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      item: req.body.item,
      serviceCharges: req.body.serviceCharges,
      address: req.body.address,
    });

    await newOrder.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

    // Stripe line items
    const line_item = req.body.item.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: item.serviceCharges * 100,
      },
      quantity: item.quantity,
    }));

    // Add service charge
    line_item.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: "Service Charge",
        },
        unit_amount: 2 * 100, // $2
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items: line_item,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};
 const verifyOrder= async(req,res)=>{
    const{orderId,success} = req.body;
    try{
        if(success=="true"){
            await orderModel.findByIdAndUpdate(orderId,{payment:true});
            res.json({success:true,message:"Paid"})
        }else{
            await orderModel.findByIdAndDelete(orderId);
            res.json({success:false,message:"Not Paid"})
        }
    }catch(error){
        console.log(error);
        res.json({success:false,message:"Error"})
        
    }
 }

 //user order for frontend
 const userOrders = async(req,res)=>{
  try{
    const orders = await orderModel.find({userId:req.body.userId})
    res.json({success:true,data:orders})
  }catch(error){
    console.log(error);
    res.json({success:false,message:"Error"})
  }
 }

 //Listing orders for admin panel
  
 const listOrders = async(req,res)=>{
  try{
    const orders = await orderModel.find({});
    res.json({success:true,data:orders})
  }catch(error){
    console.log(error);
    res.json({success:false,message:'Error'})
    
  }
 }
 //api for updating order status
 const updateStatus = async(req,res)=>{
  try{
    await orderModel.findByIdAndUpdate(req.body.orderId,{status: req.body.status })
    res.json({success:true,message:'Status Updated'})
  }catch(error){
    console.log(error);
    res.json({success:false,message:'Error'})
    
  }
 }

export { placeOrder, verifyOrder, userOrders, listOrders, updateStatus };

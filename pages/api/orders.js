import { Order } from "@/lib/models/Order";
import { mongooseConnect } from "@/lib/mongoose";
import { isAdminRequest } from "./auth/[...nextauth]";

export default async function handler(req, res) {
  await mongooseConnect();
  await isAdminRequest(req, res);

  res.json(await Order.find().sort({createdAt:-1}))
  
}
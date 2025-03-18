import axios from "axios";
import secret from "../config/secret-config";
import OrderModel from "../models/order-model";

export default class Paystack {
  initiateTransaction = async (email: string, amount: number) => {
    const response = await axios.post(
      "https://api.paystack.co/transaction/initialize",
      {
        amount: amount * 100 * 1700, // kobo & rate
        currency: "NGN",
        email,
        callback_url:
          secret.NODE_ENV === "development"
            ? "http://localhost:3000/shop?payment=success"
            : "https://elliz-store.netlify.app/shop?payment=success",
      },
      {
        headers: {
          Authorization: `Bearer ${secret.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    return {
      payment_link: response.data.data.authorization_url,
      reference: response.data.data.reference,
    };
  };

  paystackCallback = async (reference: any) => {
    const result = await axios.get(`https://api.paystack.co/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      },
    });
    if (result.data.status && result.data.data.status === "success") {
      // Transaction was successful
      console.log(`Transaction successful - referance ${reference}`);

      // find the ticke and update isPaid to true
      const ticket = await OrderModel.findOne({ reference });
      if (!ticket) return false;
      await OrderModel.findOneAndUpdate({ reference }, { paid: true });
      return true;
    } else {
      // Transaction failed or is pending
      console.log("Transaction not successful:", result.data.data);
      return false;
    }
  };
}

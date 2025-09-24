import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import API from "../api.js";

const stripePromise = loadStripe("pk_test_YOUR_PUBLISHABLE_KEY"); // Replace with Stripe publishable key

function CheckoutForm({ mentor, onClose }) {
  const stripe = useStripe();
  const elements = useElements();
  const [clientSecret, setClientSecret] = useState("");

  useEffect(() => {
    const createPaymentIntent = async () => {
      const res = await API.post("/payments/create-intent", { amount: 5000 }); // $50
      setClientSecret(res.data.clientSecret);
    };
    createPaymentIntent();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement)
      }
    });

    if (error) alert(error.message);
    else {
      alert("Payment Successful! Thank you.");
      onClose();
    }
  };

  return (
    <div className="modal show d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content p-3">
          <h5>Pay {mentor.name}</h5>
          <form onSubmit={handleSubmit}>
            <CardElement className="p-2 my-2 border" />
            <button className="btn btn-primary mt-2" type="submit" disabled={!stripe}>
              Pay $50
            </button>
            <button className="btn btn-secondary mt-2 ms-2" onClick={onClose}>Cancel</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function PayMentor(props) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm {...props} />
    </Elements>
  );
}

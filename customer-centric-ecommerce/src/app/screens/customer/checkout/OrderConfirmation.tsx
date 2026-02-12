import { useParams } from "react-router-dom";

export default function OrderConfirmation() {
  const { id } = useParams();

  return (
    <div className="text-center space-y-4">
      <h1 className="text-2xl font-bold">Order Placed Successfully</h1>
      <p>Your Order ID: {id}</p>
    </div>
  );
}

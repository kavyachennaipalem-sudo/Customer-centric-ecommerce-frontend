import { useParams } from "react-router-dom";
import { useOrderDetails } from "@/app/hooks/order/useOrderDetails";

export default function OrderDetails() {
  const { id } = useParams();
  const { data, isLoading } = useOrderDetails(id || "");

  if (isLoading) return <div>Loading...</div>;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">
        Order #{data.id}
      </h1>

      <div>
        <p>Status: {data.OrderStatus?.name}</p>
        <p>Total: ₹{data.total_amount}</p>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Items</h2>

        {data.OrderItems?.map((item: any) => (
          <div key={item.id} className="border p-3 rounded">
            <p>{item.Product?.name}</p>
            <p>Qty: {item.quantity}</p>
            <p>Price: ₹{item.price}</p>
          </div>
        ))}
      </div>

      <a
        href={`${import.meta.env.VITE_API_BASE_URL}/orders/${data.id}/invoice`}
        target="_blank"
        className="bg-black text-white px-4 py-2 inline-block"
      >
        Download Invoice
      </a>
    </div>
  );
}

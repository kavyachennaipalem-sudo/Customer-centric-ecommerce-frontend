import { useAddresses } from "@/app/hooks/address/useAddresses";

export default function AddressList({
  selected,
  onSelect,
}: {
  selected: number | null;
  onSelect: (id: number) => void;
}) {
  const { data } = useAddresses();

  if (!data) return null;

  return (
    <div className="space-y-2">
      {data.map((addr: any) => (
        <div
          key={addr.id}
          className={`border p-3 cursor-pointer ${
            selected === addr.id ? "border-black" : ""
          }`}
          onClick={() => onSelect(addr.id)}
        >
          <p>{addr.address_line1}</p>
          <p>
            {addr.city}, {addr.state}
          </p>
        </div>
      ))}
    </div>
  );
}

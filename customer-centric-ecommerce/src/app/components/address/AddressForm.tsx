import { useForm } from "react-hook-form";
import { useCreateAddress } from "@/app/hooks/address/useCreateAddress";

export default function AddressForm() {
  const { register, handleSubmit, reset } = useForm();
  const create = useCreateAddress();

  const onSubmit = (data: any) => {
    create.mutate(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-3 border p-4 rounded"
    >
      <input {...register("address_line1")} placeholder="Address Line 1" className="w-full border p-2" />
      <input {...register("city")} placeholder="City" className="w-full border p-2" />
      <input {...register("state")} placeholder="State" className="w-full border p-2" />
      <input {...register("postal_code")} placeholder="Postal Code" className="w-full border p-2" />
      <input {...register("country")} placeholder="Country" className="w-full border p-2" />
      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("is_default")} />
        Default Address
      </label>
      <button className="bg-black text-white px-4 py-2">Add Address</button>
    </form>
  );
}

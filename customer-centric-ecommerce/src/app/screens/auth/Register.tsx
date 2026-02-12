import { useForm } from "react-hook-form";
import { api } from "@/lib/api";

export default function Register() {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data: any) => {
    await api.post("/auth/register", data);
    window.location.href = "/login";
  };

  return (
    <div className="max-w-sm mx-auto mt-32 space-y-4">
      <h1 className="text-xl font-bold">Register</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <input {...register("email")} placeholder="Email" className="w-full border p-2" />
        <input {...register("password")} type="password" placeholder="Password" className="w-full border p-2" />

        <select {...register("role")} className="w-full border p-2">
          <option value="customer">Customer</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
        </select>

        <button className="w-full bg-black text-white p-2">
          Register
        </button>
      </form>
    </div>
  );
}

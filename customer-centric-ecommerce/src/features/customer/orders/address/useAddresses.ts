// src/features/customer/address/useAddresses.ts

import { useQuery } from "@tanstack/react-query"
import axios from "@/lib/api"

export type Address = {
  id: number
  address_line1: string
  city: string
  state: string
  postal_code: string
  country: string
  is_default: boolean
}

export const useAddresses = () => {
  return useQuery({
    queryKey: ["addresses"],
    queryFn: async () => {
      const { data } = await axios.get("/addresses")
      return data as Address[]
    }
  })
}

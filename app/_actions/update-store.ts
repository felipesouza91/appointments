import { api } from "@/lib/api";
import { ErrorResponse } from "@/lib/error-response";
import { CreateStoreDTO, Store } from "@/lib/types/store";
import { AxiosError } from "axios";

export const updateStore = async (
  id: string,
  data: CreateStoreDTO,
): Promise<Store | ErrorResponse> => {
  try {
    const { data: result } = await api.put<Store>(`/store/${id}`, data, {
      withCredentials: true,
    });
    return result;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.code === "ETIMEDOUT") {
        return {
          success: false,
          error: "Request timed out",
        };
      }
      if (error.status && error.status >= 400 && error.status <= 599) {
        return {
          success: false,
          error: error.response?.data?.detail || error.message,
        };
      }

      return {
        success: false,
        error: "Unknown error, try again later.",
      };
    }
    return {
      success: false,
      error: "Internal server error",
    };
  }
};

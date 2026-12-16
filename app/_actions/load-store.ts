import { api } from "@/lib/api";
import { ErrorResponse } from "@/lib/error-response";
import { StoreResume } from "@/lib/types/store";
import { AxiosError } from "axios";

export const loadStores = async (): Promise<StoreResume[] | ErrorResponse> => {
  try {
    const { data } = await api.get<StoreResume[]>("/store", {
      withCredentials: true,
    });
    return data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.code === "ETIMEDOUT") {
        return new ErrorResponse(false, "Request timed out");
      }
      if (error.status && error.status >= 400 && error.status <= 599) {
        return new ErrorResponse(
          false,
          error.response?.data?.detail || error.message,
        );
      }
      return new ErrorResponse(false, "Unknown error, try again later.");
    }
    return new ErrorResponse(false, "Internal server error");
  }
};

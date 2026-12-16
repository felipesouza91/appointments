"use server";
import { api } from "@/lib/api";
import { ErrorResponse } from "@/lib/error-response";
import { CreateStoreDTO, Store } from "@/lib/types/store";
import { AxiosError } from "axios";
import { cookies } from "next/headers";

export const createStore = async (
  data: CreateStoreDTO,
): Promise<Store | ErrorResponse> => {
  try {
    const cookie = await cookies();
    const authToken = cookie.get("auth")?.value;
    const { data: result } = await api.post<Store>("/store", data, {
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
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

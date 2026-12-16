import { loadStoreById } from "@/app/_actions/find-store-by-id";
import { StoreFormPage } from "@/components/create-store";
import { ErrorPage } from "@/components/error-component";
import type { Metadata } from "next";

type EditStoreRouteProps = {
  params: Promise<{ storeSlug: string }>;
};

export async function generateMetadata({
  params,
}: EditStoreRouteProps): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = await loadStoreById(storeSlug);

  return {
    title: `Edit ${store?.name} | Slotwise`,
    description: `Edit the details and working hours for ${store?.name}.`,
  };
}

export default async function EditStoreRoute({ params }: EditStoreRouteProps) {
  const { storeSlug } = await params;
  const store = await loadStoreById(storeSlug);
  if (!store) {
    return <ErrorPage kind="not-found" />;
  }
  return <StoreFormPage mode="edit" store={store} />;
}

import { findStoreBySlug } from "@/app/_actions/find-store-by-slug";
import { StoreAppointmentPage } from "@/app/store/[storeSlug]/components/store-appointments";
import type { Metadata } from "next";

type StorePageProps = {
  params: Promise<{ storeSlug: string }>;
};

export async function generateMetadata({
  params,
}: StorePageProps): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = await findStoreBySlug(storeSlug);
  return {
    title: `Book an appointment at ${store?.name} | Slotwise`,
    description: `Choose an appointment date and time at ${store?.name}.`,
  };
}

export default async function StorePage({ params }: StorePageProps) {
  const { storeSlug } = await params;
  const store = await findStoreBySlug(storeSlug);
  return <StoreAppointmentPage store={store!} />;
}

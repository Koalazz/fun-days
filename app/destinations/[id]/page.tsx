import { notFound } from "next/navigation";
import { destinations, sortedDestinations } from "@/data/destinations";
import DestinationView from "@/components/destination/DestinationView";

interface Props {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return destinations.map((d) => ({ id: d.id }));
}

export default async function DestinationPage({ params }: Props) {
  const { id } = await params;
  const dest = destinations.find((d) => d.id === id);
  if (!dest) notFound();

  const index = sortedDestinations.findIndex((d) => d.id === id);
  const imageLeft = index % 2 === 0;

  return <DestinationView dest={dest} imageLeft={imageLeft} />;
}

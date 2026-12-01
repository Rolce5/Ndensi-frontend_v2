import { Offering } from "../types/water.types";
import { ProviderRow } from "./ProviderRow";

export default function ProviderRowCard({ o }: { o: Offering }) {
  return (
    <div className="bg-white rounded-2xl border border-line overflow-hidden mb-2">
      <ProviderRow o={o} />
    </div>
  );
}

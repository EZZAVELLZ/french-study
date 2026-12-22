import { ReviseDeck } from "@/components/ReviseDeck";
import { vocabulary } from "@/data/catalog";

export default function RevisePage() {
  return <ReviseDeck items={vocabulary} />;
}

import type { Metadata } from "next";
import { SalwaSociety } from "./SalwaSociety";

export const metadata: Metadata = {
  title: "SALWA SOCIETY!!!",
  description: "Maximum nonsense. Minimum dignity. Welcome to Salwa Society.",
};

export default function SalwaSocietyPage() {
  return <SalwaSociety />;
}

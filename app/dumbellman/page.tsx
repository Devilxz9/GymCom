import type { Metadata } from "next";
import DumbellmanChat from "../components/dumbellman-chat";

export const metadata: Metadata = {
  title: "Dumbellman | GymCom",
  description: "Get friendly, practical workout guidance from Dumbellman.",
};

export default function DumbellmanPage() {
  return <DumbellmanChat />;
}

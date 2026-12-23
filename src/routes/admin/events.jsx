import { createFileRoute } from "@tanstack/react-router";
import EventManager from "@/components/admin/EventManager";

export const Route = createFileRoute("/admin/events")({
  component: EventManager,
});
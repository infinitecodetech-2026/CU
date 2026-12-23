import { createFileRoute } from "@tanstack/react-router";
import BannerManager from "@/components/admin/BannerManager";

export const Route = createFileRoute("/admin/")({
  component: BannerManager,
});
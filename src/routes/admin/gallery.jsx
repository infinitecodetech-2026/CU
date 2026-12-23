import { createFileRoute } from "@tanstack/react-router";
import GalleryManager from "@/components/admin/GalleryManager";

export const Route = createFileRoute("/admin/gallery")({
  component: GalleryManager,
});
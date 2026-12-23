import { createFileRoute } from "@tanstack/react-router";
import DirectoryManager from "@/components/admin/DirectoryManager";

export const Route = createFileRoute("/admin/directory")({
  component: DirectoryManager,
});
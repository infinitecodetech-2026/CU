import { createFileRoute } from "@tanstack/react-router";
import ArticleManager from "@/components/admin/ArticleManager";

export const Route = createFileRoute("/admin/articles")({
  component: ArticleManager,
});
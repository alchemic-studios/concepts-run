import path from "node:path";
import {
  buildSubjectTree,
  filterArticlesBySubject,
  loadArticleBySlug,
  loadArticles,
} from "@concepts-run/kit/content";
import type { NavLinkItem } from "@concepts-run/kit/ui";

const CONTENT_DIR = path.join(process.cwd(), "content");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");

export function getPosts() {
  return loadArticles(POSTS_DIR);
}

export function getPost(slug: string) {
  return loadArticleBySlug(POSTS_DIR, slug);
}

export function getSubjects() {
  return buildSubjectTree(getPosts());
}

export function getPostsForSubject(labelSlug: string, sublabelSlug?: string) {
  return filterArticlesBySubject(getPosts(), labelSlug, sublabelSlug);
}

export function getSiteNavLinks(): NavLinkItem[] {
  return [
    { href: "/#sites", label: "Sites" },
    { href: "/#platform", label: "Platform" },
    { href: "/notebooks", label: "Notebooks" },
    { href: "/blog", label: "Blog" },
  ];
}

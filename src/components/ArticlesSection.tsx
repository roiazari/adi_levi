import fs from "fs";
import path from "path";

import { ArticlesSectionClient } from "./ArticlesSectionClient";
import type { Article } from "./ArticlesSectionClient";

function loadArticles(): Article[] {
  try {
    const filePath = path.join(process.cwd(), "public", "articles.json");
    const raw = fs.readFileSync(filePath, "utf8");
    const json = JSON.parse(raw) as { articles?: Article[] };
    return json.articles ?? [];
  } catch {
    return [];
  }
}

export function ArticlesSection() {
  const articles = loadArticles();
  return <ArticlesSectionClient articles={articles} />;
}


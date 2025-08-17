import React from "react";
import { Card } from "../components/Card";
import { Tag } from "../components/Tag";
import { getPostColorFromCategory } from "../utils/postUtils";
import type { Post } from "../hooks/useBlogSearch";
import { useBlogSearch } from "../hooks/useBlogSearch";
import { SearchInput } from "../components/SearchInput";

interface BlogPostsSectionProps {
  posts: Post[];
}

export const BlogPostsSection: React.FC<BlogPostsSectionProps> = ({ posts }) => {
  const { inputValue, setInputValue, filteredPosts, doSearch } = useBlogSearch(posts);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      doSearch();
    }
  };

  return (
    <section className="py-20 bg-zinc-900/30 backdrop-blur-sm">
      <div className="container">
        <SearchInput
          value={inputValue}
          onChange={setInputValue}
          placeholder="Поиск по статьям..."
          onKeyDown={handleKeyDown}
          onSearch={doSearch}
        />

        {filteredPosts.length === 0 ? (
          <p className="text-center text-zinc-400 mt-10">Посты не найдены</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map(({ data: { category, title, description }, slug }) => (
              <a key={slug} href={`/blog/${slug}`}>
                <Card color={getPostColorFromCategory(category)}>
                  <Tag color={getPostColorFromCategory(category)}>{category}</Tag>
                  <h2 className="font-heading font-black text-3xl mt-4">{title}</h2>
                  <p className="text-lg mt-6 text-zinc-400">{description}</p>
                </Card>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

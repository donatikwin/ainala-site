import { useState, useMemo } from "react";

export interface Post {
  data: {
    category: string;
    title: string;
    description: string;
    author?: string;
    tags?: string[];
  };
  slug: string;
}

export const useBlogSearch = (posts: Post[]) => {
  const [inputValue, setInputValue] = useState("");   // текущее значение инпута
  const [query, setQuery] = useState("");             // фактический запрос для поиска

  const filteredPosts = useMemo(() => {
    if (!query) return posts;

    const lowerQuery = query.toLowerCase();

    return posts.filter(({ data: { title, description, category, author, tags } }) => {
      return (
        title.toLowerCase().includes(lowerQuery) ||
        description.toLowerCase().includes(lowerQuery) ||
        category.toLowerCase().includes(lowerQuery) ||
        (author && author.toLowerCase().includes(lowerQuery)) ||
        (tags && tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
      );
    });
  }, [query, posts]);

  const doSearch = () => setQuery(inputValue);

  return { inputValue, setInputValue, query, filteredPosts, doSearch };
};

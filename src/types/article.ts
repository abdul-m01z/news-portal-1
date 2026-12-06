export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  categoryId?: string;
  author: string;
  publishedAt: string;
  readTime: number;
  image: string;
  featured?: boolean;
  tags?: string[];
}

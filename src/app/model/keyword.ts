import { query } from '../lib/db';
import { Keywords } from '../types';

export class KeywordModel {
  static async getKeywordsByCategoryId(categoryId: number): Promise<Keywords[]> {
    try {
      const result = await query<Keywords>('SELECT * FROM keywords WHERE category = $1', [categoryId]);

      return result.rows;
    } catch (error) {
      console.error(`Error fetching Keywords Path:`, error);
      throw new Error(`Failed to fetch Keywords path`);
    }

  }

  static async getKeywords(): Promise<Keywords[] | null> {
    try {
      const result = await query<Keywords>(`SELECT
  k.slug AS keyword_slug,
  c.slug AS category_slug,
  p.slug AS parent_slug,
  gp.slug AS grandparent_slug
FROM
  keywords k
LEFT JOIN categories c ON k.category = c.id
LEFT JOIN categories p ON c.parent_id = p.id
LEFT JOIN categories gp ON p.parent_id = gp.id
WHERE gp.id IS NOT NULL`);
      return result.rows.length > 0 ? result.rows : null;
    } catch (error) {
      console.error(`Error fetching Keyword by slug:`, error);
      throw new Error(`Failed to fetch Keyword by slug`);
    }
  }
  static async getKeywordBySlug(slug: string): Promise<Keywords | null> {
    try {
      const result = await query<Keywords>('SELECT * FROM keywords WHERE slug = $1', [slug]);
      return result.rows.length > 0 ? result.rows[0] : null;
    } catch (error) {
      console.error(`Error fetching Keyword by slug:`, error);
      throw new Error(`Failed to fetch Keyword by slug`);
    }
  }
  // Add more methods as needed
}
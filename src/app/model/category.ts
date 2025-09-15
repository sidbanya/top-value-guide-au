import { query } from "../lib/db";
import { Category } from "../types";

export class CategoryModel {
  /**
   * Fetches all categories from the database.
   * @returns A promise resolving to an array of categories.
   */
  static async getBaseCategories(): Promise<Category[]> {
    try {
      const result = await query<Category>(
        "SELECT * FROM categories where parent_id is null"
      );
      return result.rows;
    } catch (error) {
      console.error("Error fetching all categories:", error);
      throw new Error("Failed to fetch categories");
    }
  }

  /**
   * Fetches a category by its ID.
   * @param id - The ID of the category.
   * @returns A promise resolving to the category or null if not found.
   */
  static async getById(id: number): Promise<Category | null> {
    try {
      const result = await query<Category>(
        "SELECT * FROM categories WHERE id = $1",
        [id]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error fetching category with ID ${id}:`, error);
      throw new Error(`Failed to fetch category with ID ${id}`);
    }
  }
  /**
   * Fetches a category by its ID.
   * @param id - The ID of the category.
   * @returns A promise resolving to the category or null if not found.
   */
  static async getBySlug(slug: string): Promise<Category | null> {
    try {
      const result = await query<Category>(
        "SELECT * FROM categories WHERE slug = $1",
        [slug]
      );
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error fetching category with ID ${slug}:`, error);
      throw new Error(`Failed to fetch category with ID ${slug}`);
    }
  }
  /**
   * Fetches all subcategories of a given parent category.
   * @param parentId - The ID of the parent category.
   * @returns A promise resolving to an array of subcategories.
   */
  static async getSubcategories(parentId: number): Promise<Category[]> {
    try {
      const result = await query<Category>(
        "SELECT id, name, slug, description, parent_id, image_url FROM categories WHERE parent_id = $1",
        [parentId]
      );
      return result.rows;
    } catch (error) {
      console.error(
        `Error fetching subcategories for parent ID ${parentId}:`,
        error
      );
      throw new Error(
        `Failed to fetch subcategories for parent ID ${parentId}`
      );
    }
  }
  static async getSlugPathForMainCategories(): Promise<Category[]> {
    try {
      const result = await query<Category>(
        "Select * from categories where parent_id is null"
      );
      return result.rows;
    } catch (error) {
      console.error(`Error fetching Slug Path:`, error);
      throw new Error(`Failed to fetch slug path`);
    }
  }
  static async getSlugPathForSubCategories(): Promise<Category[]> {
    try {
      const result = await query<Category>(
        `SELECT 
  c.*, 
  p.slug AS parent_slug
FROM 
  categories c
LEFT JOIN 
  categories p
ON 
  c.parent_id = p.id
WHERE 
  c.parent_id IN (3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25);
`
      );
      return result.rows;
    } catch (error) {
      console.error(`Error fetching Slug Path:`, error);
      throw new Error(`Failed to fetch slug path`);
    }
  }

  static async getSlugPathForLeafCategories(): Promise<Category[]> {
    try {
      const result = await query<Category>(
       `SELECT
  leaf.id AS leaf_id,
  leaf.slug AS leaf_slug,
  parent.slug AS parent_slug,
  grandparent.slug AS grandparent_slug
FROM
  categories leaf
LEFT JOIN categories parent ON leaf.parent_id = parent.id
LEFT JOIN categories grandparent ON parent.parent_id = grandparent.id
WHERE
  leaf.parent_id NOT IN (3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25)
  AND leaf.parent_id IS NOT NULL;
`
      );
      return result.rows;
    } catch (error) {
      console.error(`Error fetching Slug Path:`, error);
      throw new Error(`Failed to fetch slug path`);
    }
  }

  static async getBreadCrumbs(id: number): Promise<Category[]> {
    try {
      const result = await query<Category>(
        "WITH RECURSIVE category_tree AS ( SELECT id, name, slug, parent_id FROM categories WHERE id = $1 UNION ALL SELECT c.id, c.name, c.slug, c.parent_id FROM categories c INNER JOIN category_tree ct ON c.id = ct.parent_id ) SELECT name, slug, id, parent_id FROM category_tree;",
        [id]
      );
      return result.rows;
    } catch (error) {
      console.error(`Error fetching Slug Path:`, error);
      throw new Error(`Failed to fetch slug path`);
    }
  }
  // Additional methods can be added here as needed
}

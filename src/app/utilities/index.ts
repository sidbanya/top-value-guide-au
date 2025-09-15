import { Category } from "../types";

const baseCategories: number[] = [
  3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  24, 25,
];
const ORDER : Record<string, number> = {
  'appliances': 1,
  'arts-crafts-sewing': 2,
  'automotive': 3,
  'baby-products': 4,
  'beauty-personal-care': 5,
  'books': 6,
  'cell-phones-accessories': 8,
  'clothing-shoes-jewelry': 9,
  'electronics': 10,
  'health-household': 12,
  'home-kitchen': 13,
  'musical-instruments': 14,
  'office-products': 15,
  'patio-lawn-garden': 16,
  'sports-outdoors': 17,
  'tools-home-improvement': 18,
  'toys-games': 19,
  'video-games': 20,
  'pet-supplies': 21,
  'movies-tv': 22,
  'industrial-scientific': 23,
  'cds-vinyl': 24,
  'grocery-gourmet-food': 25,
}
export function BreadcrumbParser(props: {
  data: { name: string; slug: string; id: number, parent_id?: number | null }[];
  selectedItem?: number;
}): { label: string; href?: string }[] {
  if (!props.data || !props.data.length) {
    return [];
  }
  return props?.data
    .sort((a, b) => a.id - b.id)
    .map((item) => {
      // Build cumulative slug path up to nth depth (current index)
      // This already uses nth depth by slicing up to index + 1
      const index = props.data.findIndex((i) => i.id === item.id);
      const slugPath = props.data
        .slice(0, index + 1)
        .map((i) => i.slug)
        .join("/");

      return {
        label: item.name,
        href:
          item.id !== props.selectedItem
        ? `/${slugPath}`
        : undefined,
      };
    });
}

export function getSlugPart(props: { id: number, parentId?: number | null }): string {
  if (baseCategories.indexOf(props.id) > -1) {
    return "category";
  } else if (props.parentId && baseCategories.indexOf(props.parentId) > -1) {
    return "sub-category";
  } else {
    return "review-listing";
  }
}

export const sortCategoriesByOrder = (categories: Category[]): Category[] => {
  return categories.sort((a, b) => {
    const orderA = ORDER[a.name] ?? Number.MAX_SAFE_INTEGER; // Default to a large number if not found
    const orderB = ORDER[b.name] ?? Number.MAX_SAFE_INTEGER;
    return orderA - orderB;
  });
};

export function extractASIN(productDetails: any[]): string | null {
  const asinDetail = productDetails.find(detail => detail.type.trim().toLowerCase() === 'asin');
  return asinDetail ? asinDetail.value.trim() : null;
}

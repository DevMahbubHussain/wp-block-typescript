export interface ProductBlockAttributes{
    numberOfItems:number,
    OrderBy: 'date' | 'title' | 'price_asc' | 'price_desc' | 'rating_desc';
    columns:number,
    categoryIds: number[],
}
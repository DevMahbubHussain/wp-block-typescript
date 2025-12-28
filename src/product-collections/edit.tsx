import apiFetch from "@wordpress/api-fetch";
import { useBlockProps } from "@wordpress/block-editor";
import { BlockEditProps } from "@wordpress/blocks";
import { useEffect, useState } from "@wordpress/element";
import ProductCard from "./components/ProductCard";
import { ProductBlockAttributes } from "./types";
import { ProductResponseItem } from "./types/product-response";

interface CategoryTerm {
    id: number;
    name: string;
}

export default function Edit({ attributes, setAttributes }: BlockEditProps<ProductBlockAttributes>) {
    const { numberOfItems, columns, categoryIds, OrderBy } = attributes;
    const [products, setProducts] = useState<ProductResponseItem[]>([]);
    const [loading, setLoading] = useState(true);
    const blockProps = useBlockProps();

    // Products Fetch Logic
      useEffect(() => {
        setLoading(true);
        apiFetch<ProductResponseItem[]>({
            path: `/wc/store/v1/products?`,
        })
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));

    }, []);
    // useEffect(() => {
    //     setLoading(true);
    //     const params = new URLSearchParams({
    //         per_page: numberOfItems.toString(),
    //         orderby: OrderBy,
    //     });

    //     if (categoryIds.length > 0) {
    //         params.append('category', categoryIds.join(','));
    //     }

    //     apiFetch<ProductResponseItem[]>({
    //         path: `/wc/store/v1/products?${params.toString()}`,
    //     })
    //         .then((data) => {
    //             setProducts(data);
    //             setLoading(false);
    //         })
    //         .catch(() => setLoading(false));

    // }, [numberOfItems, OrderBy, categoryIds]);

    // Categories Selection Logic
    // const categories = useSelect((select) => {
    //     return select('core').getEntityRecords('taxonomy', 'product_cat', { per_page: -1 }) as CategoryTerm[] | null;
    // }, []);

    // const categorySuggestions = categories
    //     ? categories.reduce((acc, cat: any) => {
    //         acc[cat.name] = cat.id;
    //         return acc;
    //     }, {} as Record<string, number>)
    //     : {};

    return (
        <div {...blockProps}>
            {/* <InspectorControls>
                <PanelBody title="Query Settings">
                    <QueryControls
                        numberOfItems={numberOfItems}
                        onNumberOfItemsChange={(val) => setAttributes({ numberOfItems: val })}
                        maxItems={20}
                        minItems={1}
                        orderBy={OrderBy as any}
                        onOrderByChange={((val: string) => setAttributes({ OrderBy: val as any })) as any}

                        categorySuggestions={categorySuggestions}
                        selectedCategories={categoryIds}
                        onCategoryChange={((selectedList: any[]) => {
                            const ids = selectedList.map((item) =>
                                typeof item === 'object' ? item.id : item
                            );
                            setAttributes({ categoryIds: ids });
                        }) as any}
                    />
                </PanelBody>
            </InspectorControls> */}

            {loading ? (
                <p>Loading Products...</p>
            ) : (
                <div className={`wc-product-grid has-columns-${columns}`}>
                    {products.length > 0 ? (
                        products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    ) : (
                        <p>No products found.</p>
                    )}
                </div>
            )}
        </div>
    );
}
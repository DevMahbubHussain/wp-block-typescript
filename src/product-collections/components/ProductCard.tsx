import React from 'react'
import { ProductResponseItem } from '../types/product-response'
import { TermList } from './TermList';
import { __ } from '@wordpress/i18n';

interface ProductCardProps {
    product: ProductResponseItem
}

const ProductCard = ({ product }: ProductCardProps) => {
    const productImage = product.images[0];
    return (
        <div className="product-card">
            {
                productImage && (
                    <img
                        src={productImage.src}
                        alt={productImage.alt || product.name}
                        className="product-image"
                    />
                )
            }
            <h3 className="product-title">{product.name}</h3>
            <div
                className="product-price"
                dangerouslySetInnerHTML={{ __html: product.price_html }}
            />
            {product.attributes.length > 0 && (
                <div className="product-attributes">
                    {product.attributes.map(attr => (
                        <span key={attr.id}>{attr.name}</span>
                    ))}
                </div>
            )}
            <div className="product-meta">
                <TermList
                  terms={product.categories}
                  label={__('Categories','smart-shop')}
                  className="is-categories"
                />
                <TermList
                 terms={product.tags}
                  label={__('Tags','smart-shop')}
                  className="is-tags"
                />
            </div>
            <a href={product.permalink} className="view-product">
                {product.add_to_cart.text}
            </a>
        </div>
    )
}

export default ProductCard
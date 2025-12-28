import { ProductResponseTermItem } from '../types/product-response';

interface TermListProps {
	terms: ProductResponseTermItem[];
	label?: string;
	className?: string;
}

export const TermList = ( { terms, label, className = '' }: TermListProps ) => {
	if ( ! terms || terms.length === 0 ) {
		return null;
	}

	return (
		<div className={ `wc-block-product-terms ${ className }` }>
			{ label && <span className="wc-block-product-terms__label">{ label }: </span> }
			<ul className="wc-block-product-terms__list">
				{ terms.map( ( term ) => (
					<li key={ term.id } className="wc-block-product-terms__item">
						<a href={ term.link } rel="tag">
							{ term.name }
						</a>
					</li>
				) ) }
			</ul>
		</div>
	);
};
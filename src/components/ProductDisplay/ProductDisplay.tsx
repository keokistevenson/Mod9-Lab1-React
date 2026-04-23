import type { ProductDisplayProps } from '../../types';



/**
 * ProductDisplay Component
 *
 * Displays product information.
 *
 * Example Usage:
 *
 * <ProductDisplay product={product} showDescription={true} showStockStatus={true} />
 * 
 *  
 * <ProductDisplay>
 *   <p>Additional details here</p>
 * </ProductDisplay>
 */

function ProductDisplay({ product, showDescription = false, showStockStatus = false, onAddToCart, children }: ProductDisplayProps) {
    return (
        <div>
            <img src={product.imageUrl} alt={product.name} style={{ width: '200px', height: '200px' }} />
            <h2>{product.name}</h2>
            <p>Price: ${product.price.toFixed(2)}</p>
            {showDescription && <p>{product.description}</p>}

            {/* Informs shoppers whether item is still in stock */}
            <p>Stock: {product.inStock ? "Yes" : "No"}</p>
            {onAddToCart && <button onClick={() => onAddToCart(product.id)}>Add to Cart</button>}
            
            {/* Additional details about product and/or promotional content */  }
            {children}

        </div>

    );
}

export default ProductDisplay;

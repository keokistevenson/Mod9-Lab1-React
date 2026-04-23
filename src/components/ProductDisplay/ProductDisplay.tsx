import type { ProductDisplayProps } from '../../types';

function ProductDisplay({ product, showDescription = false, showStockStatus = false, onAddToCart, children }: ProductDisplayProps) {
    return (
        <div>
            <img src={product.imageUrl} alt={product.name} style={{ width: '200px', height: '200px' }} />
            <h2>{product.name}</h2>
            <p>Price: ${product.price.toFixed(2)}</p>
            {showDescription && <p>{product.description}</p>}
            <p>Stock: {product.inStock ? "Yes" : "No"}</p>
            {onAddToCart && <button onClick={() => onAddToCart(product.id)}>Add to Cart</button>}
            {children}

        </div>

    );
}

export default ProductDisplay;
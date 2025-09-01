import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
    const { cart, dispatch } = useCart();

    const gameIcons = {
        ClashRoyale: 'https://miniapp.nexus-shop.ru/Resources/Games/2fde2ff0-74e8-47b0-97e2-4a0b15391418.jpg',
        BrawlStars: 'https://miniapp.nexus-shop.ru/Resources/Games/3defb739-3993-48c2-8829-b6c8ff6f9583.jpg',
        ClashOfClans: 'https://miniapp.nexus-shop.ru/Resources/Games/a7b89d4e-ab9e-4e1b-9f03-48b4fce44f35.jpg',
        HayDay: 'https://miniapp.nexus-shop.ru/Resources/Games/5e3ed9df-66fc-415c-874e-eaec2fc1ea73.jpg',
    };

    const groupedCart = cart.reduce((acc, item) => {
        acc[item.id] = acc[item.id] ? { ...item, count: acc[item.id].count + 1 } : { ...item, count: 1 };
        return acc;
    }, {});

    const quantity = groupedCart[product.id]?.count || 0;

    const handleAdd = () => dispatch({ type: 'ADD', product });
    const handleRemoveOne = () => {
        const indexToRemove = cart.findIndex(p => p.id === product.id);
        if (indexToRemove !== -1) {
            const newCart = [...cart];
            newCart.splice(indexToRemove, 1);
            dispatch({ type: 'UPDATE', products: newCart });
        }
    };

    return (
        <div className="simple-product-card">
            <Link
                to={`/product/${product.id}`}
                className="simple-product-main"
            >
                <div className="simple-product-image-wrapper">
                    <img className="simple-product-image" src={product.images} alt={product.name} />
                </div>
                <div className="simple-product-info">
                    <div className="simple-product-title">
                        <img
                            src={gameIcons[product.game] || ''}
                            className="simple-game-icon"
                            alt={product.game}
                            onError={(e) => e.target.style.display = 'none'}
                        />
                        <span>{product.name.length > 12 ? product.name.slice(0, 12) + '...' : product.name}</span>
                    </div>
                    <div className="simple-product-price">{product.price.toFixed(2)} $</div>
                </div>
            </Link>
            {quantity === 0 ? (
                <button className="simple-cart-button" onClick={handleAdd}>
                    In cart 🛒
                </button>
            ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button className="simple-cart-button" onClick={handleRemoveOne}>-</button>
                    <div style={{ border: '3px solid rgb(0, 72, 139)', padding: '2px 4px', borderRadius: '10px' }}>
                        <span>{quantity}</span>
                    </div>
                    <button className="simple-cart-button" onClick={handleAdd}>+</button>
                </div>
            )}
        </div>
    );
}

export default ProductCard;

import { useCart } from '../../context/CartContext';
import './Cart.css';
import { Link } from 'react-router-dom';

function CartBar() {
    const { cart, dispatch } = useCart();

    const gameIcons = {
        ClashRoyale: 'https://miniapp.nexus-shop.ru/Resources/Games/2fde2ff0-74e8-47b0-97e2-4a0b15391418.jpg',
        BrawlStars: 'https://miniapp.nexus-shop.ru/Resources/Games/3defb739-3993-48c2-8829-b6c8ff6f9583.jpg',
        ClashOfClans: 'https://miniapp.nexus-shop.ru/Resources/Games/a7b89d4e-ab9e-4e1b-9f03-48b4fce44f35.jpg',
        HayDay: 'https://miniapp.nexus-shop.ru/Resources/Games/5e3ed9df-66fc-415c-874e-eaec2fc1ea73.jpg',
    };

    const groupedCart = cart.reduce((acc, item) => {
        if (acc[item.id]) {
            acc[item.id].count += 1;
        } else {
            acc[item.id] = { ...item, count: 1 };
        }
        return acc;
    }, {});

    const productsWithCount = Object.values(groupedCart);

    const handleAdd = (product) => dispatch({ type: 'ADD', product });

    const handleRemoveOne = (productId) => {
        const indexToRemove = cart.findIndex(p => p.id === productId);
        if (indexToRemove !== -1) {
            const newCart = [...cart];
            newCart.splice(indexToRemove, 1);
            dispatch({ type: 'UPDATE', products: newCart });
        }
    };

    const totalPrice = productsWithCount.reduce(
        (sum, item) => sum + item.price * item.count,
        0
    );

    return (
        <div className="main-cart-div">
            <div className="in-cart-div">
                <div className='cart-btn-summa-div'>
                    <Link to="/home" className="cart-btn-back-div">
                        <a className="cart-btn-back">Back</a>
                    </Link>
                    <h3 className="cart-summa-div">for payment: <span style={{color: 'rgb(0, 186, 22)', marginLeft: '10px'}}>{totalPrice.toFixed(2)}$</span></h3>
                </div>

                <div className="cart-items-list">
                    {productsWithCount.length === 0 && ""}
                    {productsWithCount.map(product => (
                        <div key={product.id} className="cart-item">
                            <div className="cart-item-info">
                                <div className="simple-product-image-wrapper-cart">
                                    <img className="cart-item-image" src={product.images} alt={product.name} />
                                </div>

                                <div className="cart-item-main">
                                <div className="cart-item-header">
                                    <img
                                    src={gameIcons[product.game] || ''}
                                    className="simple-game-icon"
                                    alt={product.game}
                                    onError={(e) => e.target.style.display = 'none'}
                                    />
                                    <h4 className="cart-item-title">
                                    {product.name.length > 20 ? product.name.slice(0, 20) + '...' : product.name}
                                    </h4>
                                </div>

                                <div className="cart-item-details">
                                    <p className="cart-item-price">Price: {product.price.toFixed(2)}$</p>

                                    <div className="cart-item-controls">
                                    <button className="cart-btn" onClick={() => handleRemoveOne(product.id)}>-</button>
                                    <div className="cart-item-count">
                                        <span>{product.count}</span>
                                    </div>
                                    <button className="cart-btn" onClick={() => handleAdd(product)}>+</button>
                                    </div>
                                </div>
                                </div>
                            </div>
                            </div>
                    ))}
                </div>

                <div className="logo-cart-div" style={{opacity: "0.3", display: productsWithCount.length === 0 || "none"}}>
                    <i className="bi bi-basket3-fill" style={{scale: '7'}}></i>
                </div>
            </div>
        </div>
    );
}

export default CartBar;

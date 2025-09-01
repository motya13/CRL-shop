import { useParams } from "react-router-dom";
import products from "../../../data/Products";
import './ProductDetails.css'
import { useCart } from "../../../context/CartContext";
import { Link } from 'react-router-dom'

function ProductDetails() {

    const {cart, dispatch} = useCart()

    const { id } = useParams();
    const product = products.find((prod) => prod.id == id)

    console.log(product);

    const ProdName = product.name
    const ProdPrice = product.price
    const ProdImg = product.images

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
        <div className="product-info-div">
            <div className="product-detail-div">
                <Link to="/home" className="cart-btn-back-div">
                    <a className="cart-btn-back">Back</a>
                </Link>
                <div className="only-img-div">
                    <div className="img-container-div">
                        <img 
                        src={ProdImg} 
                        alt={ProdName} 
                        style={{width: "100%", borderRadius: "11px"}} 
                        />
                        <div className="gradient-overlay"></div>
                        <div className="overlay-text">
                        {ProdName} - {ProdPrice} $
                        </div>
                    </div>
                    <hr/>
                    {quantity === 0 ? (
                        <button className="simple-cart-button" onClick={handleAdd}>
                            In cart 🛒
                        </button>
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '50px' }}>
                            <button className="simple-cart-button" onClick={handleRemoveOne}>-</button>
                            <div style={{ border: '3px solid rgb(0, 72, 139)', padding: '2px 4px', borderRadius: '10px' }}>
                                <span>{quantity}</span>
                            </div>
                            <button className="simple-cart-button" onClick={handleAdd}>+</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductDetails;
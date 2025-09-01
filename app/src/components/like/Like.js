import './Like.css'
import { Link } from 'react-router-dom'

function Like() {
    return (
        <div className='like-container-div'>
            <div className='like-main-div'>
                <div className='like-btn-div'>
                    <Link to="/home" className="cart-btn-back-div">
                        <a className="cart-btn-back">Back</a>
                    </Link>
                </div>
                <div>

                </div>
            </div>
        </div>
    )
}

export default Like
import { useEffect, useState } from 'react';
import WebApp from '@twa-dev/sdk';
import '../profile/Profile.css'
import { Link } from 'react-router-dom';

function Profile() {
    const [user, setUser] = useState(null);
    
      useEffect(() => {
        WebApp.ready();
        WebApp.setHeaderColor('#181822');
    
        if (WebApp.initDataUnsafe.user) {
          setUser(WebApp.initDataUnsafe.user);
        }
      }, []);

      const bal = '0.00$'
    
      return (
        <div>
          {user && (
            <div className='profile-container-div'>
                <Link to="/home" className="cart-btn-back-div">
                    <a className="cart-btn-back">Back</a>
                </Link>
                <div className='profile-main-div'>
                    <div className='user-photo-div'>
                        {user?.photo_url && (
                        <img
                            src={user.photo_url}
                            alt="User avatar"
                            width={60}
                            height={60}
                            style={{
                            borderRadius: '10%',
                            objectFit: 'cover'
                            }}
                        />
                        )}
                        <div className='user-name-id'>
                            <h3 style={{margin: '0'}}>{user.first_name}</h3>
                            <h6 style={{margin: '0', color: 'rgba(165, 165, 165, 1)'}}>@{user.username}</h6>
                            <h6 style={{margin: '0', color: 'rgba(165, 165, 165, 1)'}}>{user.id}</h6>
                        </div>
                    </div>
                    <div className='icons-div'>
                        <a href='/likes'><i class='bi bi-heart-fill' style={{color: 'white', fontSize: '1.5em'}}></i></a>
                        <a href='https://t.me/Z1mmo'><i class='bi bi-headset' style={{color: 'white', fontSize: '1.7em'}}></i></a>
                    </div>
                </div>
                <hr/>
                <div className='bal-main-div'>
                    <div className='bal-div'>
                        <div className='balance-text-div'>
                            <div className='balance-div'>
                                <i class='bi bi-wallet2'></i>
                                <h6 style={{margin: '0', marginLeft: '6px', color: '#aaaaaaff'}}>Balance</h6>
                            </div>
                        </div>
                        <div>
                            <h1 style={{margin: '0'}}>{bal}</h1>
                        </div>
                    </div>
                    <div className='btn-add-wallet-div'>
                        <button className="simple-cart-button">
                            Top up balance
                        </button>
                    </div>
                </div>
                <hr/>
            </div>
          )}
        </div>
      );
}

export default Profile
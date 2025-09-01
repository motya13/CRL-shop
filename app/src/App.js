import { useEffect } from 'react';
import './App.css';
import FooterBar from './components/footer/Footer';
import WebApp from '@twa-dev/sdk';
import MainContainer from './components/main/Main';
import { Route, Routes } from 'react-router-dom';
import CartBar from './components/cart/Cart';
import Profile from './components/profile/Profile';
import Like from './components/like/Like';
import ProductDetails from './components/product/productDetails/ProductDetails';

function NotFound() {
  return (
    <div style={{display: 'flex', width: '100%', height: '100vh', justifyContent: 'center', alignItems: 'center', marginBottom: '87px'}}>
      <h1>404 Not Found</h1>
    </div>
  )
}

function App() {

  useEffect(() => {
    WebApp.ready();

    // Дадим Telegram время отрисовать обычный хедер
    setTimeout(() => {
        WebApp.setHeaderColor("bg_color");
        WebApp.expand();
    }, 300);
}, []);



  return (
    <div className="App">
      <Routes>
          <Route path='/' element={<MainContainer />}/>
          <Route path='*' element={<NotFound />}/>
          <Route path='/home' element={<MainContainer />}/>
          <Route path='/cart' element={<CartBar />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/likes' element={<Like />} />
          <Route path='/product/:id' element={<ProductDetails />} />
        </Routes>

        <FooterBar />

        <script src="https://telegram.org/js/telegram-web-app.js"></script>
    </div>
  );
}

export default App;
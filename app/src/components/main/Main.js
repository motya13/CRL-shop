import './Main.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import ProductCard from '../product/productCard/ProductCard';
import products from '../../data/Products';

function MainContainer() {
    return (
        <div className='home-content-css'>
            <div className='ad-content-css'>

            </div>
            <div className='products-box-css'>
                <div className='product-cat-div-css'>
                    <div className='line-div-css' />
                    <div className='name-cat-div'>
                        <h2>Games</h2>
                    </div>
                </div>
                <div className="product-div-css">
                    <Swiper
                        slidesPerView="3.9"
                        freeMode={true}
                        modules={[FreeMode]}
                        className="mySwiper"
                    >
                        <SwiperSlide className="slide-css">
                            <img src="https://miniapp.nexus-shop.ru/Resources/Games/2fde2ff0-74e8-47b0-97e2-4a0b15391418.jpg" alt="" />
                        </SwiperSlide>
                        <SwiperSlide className="slide-css">
                            <img src="https://miniapp.nexus-shop.ru/Resources/Games/3defb739-3993-48c2-8829-b6c8ff6f9583.jpg" alt="" />
                        </SwiperSlide>
                        <SwiperSlide className="slide-css">
                            <img src="https://miniapp.nexus-shop.ru/Resources/Games/a7b89d4e-ab9e-4e1b-9f03-48b4fce44f35.jpg" alt="" />
                        </SwiperSlide>
                        <SwiperSlide className="slide-css">
                            <img src="https://miniapp.nexus-shop.ru/Resources/Games/5e3ed9df-66fc-415c-874e-eaec2fc1ea73.jpg" alt="" />
                        </SwiperSlide>
                    </Swiper>

                </div>
            </div>
            <div className='products-css'>
                <div className='product-cat-div-css'>
                    <div className='line-div-css' />
                    <div className='name-cat-div'>
                        <h2>Popular</h2>
                    </div>
                </div>
                <Swiper
                    slidesPerView={1.85}
                    spaceBetween={12}
                    freeMode={true}
                    modules={[FreeMode]}
                >
                    {products.map(product => (
                        <SwiperSlide key={product.id}>
                            <ProductCard product={product} />
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
            <div className='products-css'>
                <div className='product-cat-div-css'>
                    <div className='line-div-css' />
                    <div className='name-cat-div'>
                        <h2>Discounts</h2>
                    </div>
                </div>
                <Swiper
                    slidesPerView={1.85}
                    spaceBetween={12}
                    freeMode={true}
                    modules={[FreeMode]}
                >
                    {products.map(product => (
                        <SwiperSlide key={product.id}>
                            <ProductCard product={product} />
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
            <div className='products-css'>
                <div className='product-cat-div-css'>
                    <div className='line-div-css' />
                    <div className='name-cat-div'>
                        <h2>New</h2>
                    </div>
                </div>
                <Swiper
                    slidesPerView={1.85}
                    spaceBetween={12}
                    freeMode={true}
                    modules={[FreeMode]}
                >
                    {products.map(product => (
                        <SwiperSlide key={product.id}>
                            <ProductCard product={product} />
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </div>
    )
}

export default MainContainer
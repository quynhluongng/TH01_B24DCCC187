import React, { useState } from 'react';
import TodoList from './BT/TodoList';
import ColorBox from './BT/ColorBox';
import ProductItem from './BT/ProductItem';
import Post from './BT/Post';

const productsData = [
  { id: 1, name: 'Sách', price: 10000 },
  { id: 2, name: 'Bút', price: 5000 },
  { id: 3, name: 'Vở', price: 7000 },
];

function App() {
  const [selectedColor, setSelectedColor] = useState('');
  const [cart, setCart] = useState([]);
  
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <TodoList />

      <hr style={{ margin: '30px 0' }} />

      <h2>Bài 2: Bộ chọn màu</h2>
      <button onClick={() => setSelectedColor('red')}>Đỏ</button>
      <button onClick={() => setSelectedColor('blue')}>Xanh</button>
      <button onClick={() => setSelectedColor('yellow')}>Vàng</button>
      {selectedColor && <ColorBox color={selectedColor} />}

      <hr style={{ margin: '30px 0' }} />

      <h2>Bài 3: Giỏ hàng</h2>
      <h3>Sản phẩm</h3>
      <div>
        {productsData.map(product => (
          <ProductItem key={product.id} product={product} onAddToCart={handleAddToCart} />
        ))}
      </div>
      <h3>Giỏ hàng</h3>
      <div>
        <ul>
          {cart.map((item, index) => (
            <li key={index}>{item.name} - {item.price}₫</li>
          ))}
        </ul>
        <p>Tổng tiền: {total}₫</p>
      </div>

      <hr style={{ margin: '30px 0' }} />

      <h2>Bài 4: Like/Dislike Post</h2>
      <Post content="Học ReactJS có khó không?" />
      <Post content="Props và State là gì?" />
      <Post content="Lập trình web có vui không?" />
    </div>
  );
}

export default App;
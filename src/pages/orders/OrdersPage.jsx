import { Link } from 'react-router';
import axios from 'axios';
import { useState, useEffect } from 'react';
import { Header } from '../../components/Header';

import './OrdersPage.css';
import { OrdersGrid } from './OrdersGrid';
// import { products } from '../../starting-code/data/products';v

function OrdersPage({ cart }) {
  const [OrdersPage, setOrders] = useState([]);

  useEffect(() => {
    const getOrders = async () => {
      const response = await axios.get('/api/orders?expand=products');
      setOrders(response.data);
    };

    getOrders();
  }, []);

  return (
    <>
      <title>Orders</title>

      <Header cart={cart} />
      <div class='header'>
        <div class='left-section'>
          <Link to='/' class='header-link'>
            <img class='logo' src='images/logo-white.png' />
            <img class='mobile-logo' src='images/mobile-logo-white.png' />
          </Link>
        </div>

        <div class='middle-section'>
          <input class='search-bar' type='text' placeholder='Search' />

          <button class='search-button'>
            <img class='search-icon' src='images/icons/search-icon.png' />
          </button>
        </div>

        <div class='right-section'>
          <Link class='orders-link header-link' to='/orders'>
            <span class='orders-text'>Orders</span>
          </Link>

          <Link class='cart-link header-link' to='/checkout'>
            <img class='cart-icon' src='images/icons/cart-icon.png' />
            <div class='cart-quantity'>3</div>
            <div class='cart-text'>Cart</div>
          </Link>
        </div>
      </div>

      <div class='orders-page'>
        <div class='page-title'>Your Orders</div>
        <OrdersGrid OrdersPage={OrdersPage} />
      </div>
    </>
  );
}

export default OrdersPage;

import React from 'react'
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';


function Home() {
  const [loggedInUser, setLoggedInUser] = useState('');
  const [products, setProducts] = useState([]);
  useEffect(() => {
    setLoggedInUser(localStorage.getItem("loggedInUser"))
  }, []);

  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem('token');
    localStorage.removeItem("loggedInUser");
    handleSuccess("user logged out successfully");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  }
  const fetchProducts = async () => {
    try {
      const url = "http://localhost:8080/products";
      const headers = {
        headers: {
          'Authorization': localStorage.getItem('token')
        }
      }
      const response = await fetch(url, headers);
      const result = await response.json();
      console.log(result);
      setProducts(result);
    }
    catch (error) {
      handleError(error)
    }
  };

  useEffect(() => {
    fetchProducts()
  }, [])
  return (
    <div>
      <h1>{loggedInUser}</h1>
      <button onClick={handleLogout}>Logout</button>
      <ul>
        {
          products && products.map((items, index) => (
            <li key={index}>
              {items.name} : {items.price}
            </li>
          ))
        }
      </ul>
      <ToastContainer />
    </div>
  )
}

export default Home
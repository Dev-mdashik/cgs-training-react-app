import React, { useState } from 'react'
import img1 from '../assets/images/img-1.jfif';
import img2 from '../assets/images/img-2.jfif';
import img3 from '../assets/images/img-3.jfif';
import img4 from '../assets/images/img-4.jfif';
import img5 from '../assets/images/img-5.jfif';
import img6 from '../assets/images/img-6.jfif';
import img7 from '../assets/images/img-7.jfif';
import img8 from '../assets/images/img-8.jfif';
import img9 from '../assets/images/img-9.jfif';
import { Link } from 'react-router';

const initialState = [
    {id: 1, name: 'Full Hand T-Shirt', price: '$500', brand: 'U.S Polo', img: img1},
    {id: 2, name: 'Polo T-Shirt', price: '$250', brand: 'Louis Philip', img: img2},
    {id: 3, name: 'Track Pant', price: '$125', brand: 'U.S Polo', img: img4},    
    {id: 4, name: 'Watch blicks', price: '$125', brand: 'Rolex', img: img6},    
    {id: 5, name: 'Work Bag', price: '$125', brand: 'Rubeen', img: img7},    
    {id: 6, name: 'Full Sleeve', price: '$120', brand: 'Wrogn', img: img3},
    {id: 7, name: 'Silver Watch', price: '$1000', brand: 'Rado', img: img5},    
    {id: 8, name: 'Face Mask', price: '$125', brand: 'U.S Polo', img: img8},        
    {id: 9, name: 'Men"s Cap', price: '$125', brand: 'Happy', img: img9},        
    {id: 10, name: 'Full Hand T-Shirt', price: '$125', brand: 'U.S Polo', img: img1},        
];

const Products = () => {
     const [products, setProducts] = useState(initialState);
    console.log(products);

  return (
    <>
    <h3 className='products-list'>Products List</h3>
            <div className="products">
                {products.map((item)=> (
                    <Link to={`${item.id}`}>
                    <div className="card" key={item.id}>
                        <div className='card-header'>
                            <img src={item.img} alt="" />
                        </div>
                        <div className='card-body'>
                            <div className='card-content'>
                                <span>{item.brand}</span>
                                <h5>{item.name}</h5>
                                <h6>{item.price}</h6>
                            </div>
                            <div className='add-to-cart'>🛒</div>
                        </div>
                    </div>
                    </Link>
                ))}               
            </div> 
    </>
  )
}

export default Products
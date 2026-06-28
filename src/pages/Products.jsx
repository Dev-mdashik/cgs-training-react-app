import React, { useEffect, useState } from 'react'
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
import { deleteProduct, getProduct } from '../services/utils/productService';
import ProductForm from './productForm';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import Pagination from '../components/Pagination';
import FilterProducts from '../components/FilterProducts';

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
    const [products, setProducts] = useState([]);  
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [category, setCategory] = useState('');
    const [brand, setBrand] = useState([]);
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [allBrands, setAllBrands] = useState([]);
    const [sweetAlert, setSweetAlert] = useState({});
    const dispatch = useDispatch();  
    const navigate = useNavigate();
    
    const user = JSON.parse(localStorage.getItem('user'));
    // console.log(products);
    // console.log('category',category);
    // console.log('brand',brand);
    // console.log('minPrice',minPrice);
    // console.log('maxPrice',maxPrice);
    // console.log('allBrands',allBrands);

    const handleDelete = async (prodId, name) => {  
        const confirm = window.confirm(`Do you want to delete ${name}`)
        if(confirm){
            const deletedData = await deleteProduct(prodId);   
            setSweetAlert(deletedData);
            console.log('deleteData',deletedData);        
        }      
    }

    const handleEdit = (prod) => {
        dispatch({type: 'products/getSingleProduct', payload: prod});
        navigate(`edit-product/${prod._id}`);
    }

    const getDatas = async () => {        
        const fetchData = await getProduct(page, limit, category, brand, minPrice, maxPrice);
        setProducts(fetchData)   
        setAllBrands(fetchData.allBrands)        
    }

    useEffect(()=>{
        getDatas()
    },[page, limit, category, brand, minPrice, maxPrice, sweetAlert]);        
    

  return (
    <>
    <h3 className='products-list'>Products List</h3>
    {user?.role === 'admin' && <Link to={'/add-product'}><button>Add Product</button></Link>}
        <div className="flex" style={{display: 'flex'}}>
            <FilterProducts
             category={category}
             brand={brand} 
             minPrice={minPrice}
             maxPrice={maxPrice}
             setCategory={setCategory}
             setBrand={setBrand}
             setMinPrice={setMinPrice}
             setMaxPrice={setMaxPrice}
             allBrands={allBrands}
            />
            <div className="products">
                {products?.data?.length !== 0 ? products?.data?.map((item)=> (
                    <div className="card" key={item._id}>
                        <div className='card-header'>
                            <Link to={`${item._id}`}>
                                <img src={`${import.meta.env.VITE_BACKEND_URI}${item.img}`} alt="" />
                            </Link>
                            {user?.role === 'admin' && <div className="actions">
                                <button onClick={()=>handleEdit(item)}>Edit</button>
                                <button onClick={()=>handleDelete(item._id, item.name)}>Delete</button>
                            </div>}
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
                )) : <h3>No Record Found</h3>
                }               
            </div>            
        </div> 
            <Pagination limit={limit} setLimit={setLimit} page={page} setPage={setPage} products={products} />            
    </>
  )
}

export default Products
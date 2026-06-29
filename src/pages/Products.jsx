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
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Pagination from '../components/Pagination';
import FilterProducts from '../components/FilterProducts';
import { useAuth } from '../context/AuthContext';

const initialState = [
    { id: 1, name: 'Full Hand T-Shirt', price: '$500', brand: 'U.S Polo', img: img1 },
    { id: 2, name: 'Polo T-Shirt', price: '$250', brand: 'Louis Philip', img: img2 },
    { id: 3, name: 'Track Pant', price: '$125', brand: 'U.S Polo', img: img4 },
    { id: 4, name: 'Watch blicks', price: '$125', brand: 'Rolex', img: img6 },
    { id: 5, name: 'Work Bag', price: '$125', brand: 'Rubeen', img: img7 },
    { id: 6, name: 'Full Sleeve', price: '$120', brand: 'Wrogn', img: img3 },
    { id: 7, name: 'Silver Watch', price: '$1000', brand: 'Rado', img: img5 },
    { id: 8, name: 'Face Mask', price: '$125', brand: 'U.S Polo', img: img8 },
    { id: 9, name: 'Men"s Cap', price: '$125', brand: 'Happy', img: img9 },
    { id: 10, name: 'Full Hand T-Shirt', price: '$125', brand: 'U.S Polo', img: img1 },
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
    const search = useSelector((state) => state.productSlice.search)
    console.log('search', search);
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleDelete = async (prodId, name) => {
        const confirm = window.confirm(`Do you want to delete ${name}`)
        if (confirm) {
            const deletedData = await deleteProduct(prodId);
            setSweetAlert(deletedData);
            console.log('deleteData', deletedData);
        }
    }

    const handleEdit = (prod) => {
        dispatch({ type: 'products/getSingleProduct', payload: prod });
        navigate(`edit-product/${prod._id}`);
    }

    const getDatas = async () => {
        const fetchData = await getProduct(page, limit, search, category, brand, minPrice, maxPrice);
        setProducts(fetchData)
        setAllBrands(fetchData.allBrands)
    }

    useEffect(() => {
        getDatas()
    }, [page, limit, search, category, brand, minPrice, maxPrice, sweetAlert]);

    return (
        <div className="products-container-wrapper">
            <div className="products-header">
                <div className="title-area">
                    <h3 className="products-list">Explore Our Products</h3>
                    <span className="products-count">
                        Showing {products?.data?.length || 0} premium items
                    </span>
                </div>
                {user?.role === 'admin' && (
                    <Link to={'/add-product'} className="add-product-btn-link">
                        <button className="add-product-btn">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-icon"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            <span>Add Product</span>
                        </button>
                    </Link>
                )}
            </div>

            <div className="flex products-layout">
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
                <div className="products-grid-container">
                    <div className="products">
                        {products?.data?.length !== 0 ? products?.data?.map((item) => (
                            <div className="card" key={item._id}>
                                <div className="card-header">
                                    {/* <Link to={`/view-product/${item._id}`} className="product-image-link"> */}
                                    <img src={item.img} alt={item.name} className="product-image" onClick={() => navigate(`view-product/${item._id}`)} />
                                    {/* </Link> */}
                                    {user?.role === 'admin' && (
                                        <div className="actions">
                                            <button onClick={() => handleEdit(item)} className="edit-action-btn" title="Edit Product">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="action-icon"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                            </button>
                                            <button onClick={() => handleDelete(item._id, item.name)} className="delete-action-btn" title="Delete Product">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="action-icon"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="card-body">
                                    <div className="card-content">
                                        <span className="product-brand">{item.brand}</span>
                                        <h5 className="product-name" title={item.name}>{item.name}</h5>
                                        <h6 className="product-price">{item.price}</h6>
                                    </div>
                                    <button className="add-to-cart-btn" aria-label="Add to cart">
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cart-btn-icon"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                                    </button>
                                </div>
                            </div>
                        )) : (
                            <div className="no-records">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="no-records-icon"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                                <h3>No Record Found</h3>
                                <p>Try adjusting your search filters or clear some fields.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Pagination limit={limit} setLimit={setLimit} page={page} setPage={setPage} products={products} />
        </div>
    )
}

export default Products
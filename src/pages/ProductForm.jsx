import React, { useEffect, useState } from 'react'
import { addProduct, getProduct, getProductById, updateProduct } from '../services/utils/productService';
import { Link, useNavigate, useParams } from 'react-router';
import { useSelector } from 'react-redux';


const initialState = {
    name: '',
    price: 0,
    brand: '',
    category: '',
    img: '',
}

const categories = ['Clothes','Electronics','Others'];

const ProductForm = () => {    
    const [input, setInput] = useState(initialState);    
    const navigate = useNavigate();
    const params = useParams()
    const {id} = params;
    const singleProduct = useSelector((state)=> state.productSlice.singleProduct);

    
    const getDatas = async () => {  
        if(id){
            const getProduct = await getProductById(id);
            if(getProduct?.data){
                setInput(getProduct.data)
            }            
        }                    
    }
      
    useEffect(()=>{
        getDatas()
    },[])

    const handleChange = (e) => {
        const {name, value} = e.target;
        setInput((prevInput)=> {
            return {
                ...prevInput, [name] : value
            }
        })
    }       

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(id){        
            try{                
                await updateProduct(id, input);
                navigate('/');
            } catch (e) {
                console.error(e.message)
            }
        } else {
             try{                
                await addProduct(input);
                navigate('/');
            } catch (e) {
                console.error(e.message)
            }
        }
    }

    console.log(input);    
    

  return (
    <div className='product-form-container'>
        <div className="product-form-card">
            <div className="form-header-row">
                <Link to={'/'} className="back-link-btn">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="back-icon"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    <span>Back to Products</span>
                </Link>
                <h2 className="form-title">{id ? 'Edit Product Details' : 'Register New Product'}</h2>
            </div>
            
            <form onSubmit={handleSubmit} className="premium-form">
                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="name">Product Name</label>
                        <input 
                            type="text" 
                            name='name' 
                            id='name' 
                            placeholder="e.g. Vintage Denim Jacket"
                            onChange={handleChange} 
                            value={input.name} 
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="price">Price (USD)</label>
                        <input 
                            type="text" 
                            name='price' 
                            id='price' 
                            placeholder="e.g. $120"
                            onChange={handleChange} 
                            value={input.price} 
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="brand">Brand</label>
                        <input 
                            type="text" 
                            name='brand' 
                            id='brand' 
                            placeholder="e.g. Levi's"
                            onChange={handleChange} 
                            value={input.brand} 
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="category">Category</label>
                        <div className="select-wrapper">
                            <select name="category" id="category" onChange={handleChange} value={input.category} required>
                                <option value="">Select category</option>
                                {categories.map((item, i)=>(
                                    <option value={item} key={i}>{item}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                <div className="form-group full-width upload-section">
                    <label htmlFor="img">Product Image</label>
                    <div className="file-upload-dropzone">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="upload-cloud-icon"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                        <div className="dropzone-text">
                            <span className="highlight-text">Click to upload image file</span>
                            <span className="support-text">PNG, JPG, JPEG up to 5MB</span>
                        </div>
                        <input type="file" name='img' id='img' onChange={handleChange} className="file-input-hidden" />
                    </div>
                    {singleProduct.id && input.img && (
                        <div className="image-preview-container">
                            <img src={`${import.meta.env.VITE_BACKEND_URI}${input.img}`} alt="Preview" className="uploaded-image-preview" />
                            <span className="preview-label">Active Image Preview</span>
                        </div>
                    )}
                </div>

                <div className="form-actions">
                    <button type="submit" className="form-submit-btn">
                        <span>{id ? 'Save Product Changes' : 'Create Product'}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="submit-icon"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    </button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default ProductForm
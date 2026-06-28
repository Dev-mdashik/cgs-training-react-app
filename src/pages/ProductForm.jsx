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
    <div className='product-form'>
        <Link to={'/'}><button>Back</button></Link>
        <form onSubmit={handleSubmit}>
            <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" name='name' id='name' onChange={handleChange} value={input.name} />
            </div>
            <div className="form-group">
                <label htmlFor="price">Price</label>
                <input type="text" name='price' id='price' onChange={handleChange} value={input.price} />
            </div>
            <div className="form-group">
                <label htmlFor="brand">brand</label>
                <input type="text" name='brand' id='brand' onChange={handleChange} value={input.brand} />
            </div>
            <div className="form-group">
                <label htmlFor="category">category</label>
                <select name="category" id="category" onChange={handleChange} value={input.category}>
                    <option value="">Select category</option>
                    {categories.map((item, i)=>(
                        <option value={item} key={i}>{item}</option>
                    ))}
                </select>                
            </div>
            <div className="form-group">
                <label htmlFor="img">Image upload</label>
                <input type="file" name='img' id='img' onChange={handleChange} />
                {singleProduct.id && <img src={`${import.meta.env.VITE_BACKEND_URI}${input.img}`} />}
            </div>
            <button>{id ? 'Edit Product' : 'Add Product'}</button>
        </form>
    </div>
  )
}

export default ProductForm
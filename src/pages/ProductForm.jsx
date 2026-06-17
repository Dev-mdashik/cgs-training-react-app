import React, { useEffect, useState } from 'react'
import { addProduct, getProduct } from '../services/utils/productService';
import { Link, useNavigate } from 'react-router';
import { useSelector } from 'react-redux';


const initialState = {
    name: '',
    price: 0,
    brand: '',
    img: '',
}

const ProductForm = () => {
    const [products, setProducts] = useState([]);
    const [input, setInput] = useState(initialState);
    const navigate = useNavigate();
    const singleProduct = useSelector((state)=> state.productSlice.singleProduct);
    console.log('selector',singleProduct)

    
    const getDatas = async () => {        
        const fetchData = await getProduct();
        setProducts(fetchData.data)           
    }
    
    useEffect(()=>{
        if(singleProduct.id){
            setInput(singleProduct);
        } else {        
            getDatas()
        }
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
        if(!singleProduct.id){        
            try{
                const newId = products.length + 1;
                await addProduct({id: newId, ...input});
                navigate('/');
            } catch (e) {
                console.error(e.message)
            }
        } else {
             try{
                const newId = products.length + 1;
                await addProduct({id: newId, ...input});
                navigate('/');
            } catch (e) {
                console.error(e.message)
            }
        }
    }

    console.log(input);
    console.log(products);
    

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
                <label htmlFor="img">Image upload</label>
                <input type="file" name='img' id='img' onChange={handleChange} />
                {singleProduct.id && <img src={`${import.meta.env.VITE_BACKEND_URI}${input.img}`} />}
            </div>
            <button>{singleProduct.id ? 'Edit Product' : 'Add Product'}</button>
        </form>
    </div>
  )
}

export default ProductForm
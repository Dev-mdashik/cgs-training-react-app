import React, { Fragment } from 'react'

const categories = ['Clothes','Electronics','Others'];
const FilterProducts = ({category, brand, minPrice, maxPrice, allBrands, setCategory, setBrand, setMinPrice, setMaxPrice}) => {

    const handleBrand = (e) => {
        const {value, checked} = e.target;
        console.log('value', value)
        console.log('checked', checked)
        if(checked){
            setBrand((item) => [...item, value])
        } else {
            setBrand((item)=> item.filter((b)=> b !== value));
        }
    }
    
  return (
    <>
        <div className="filter-products">
            <div className="card">
                <div className="category">   
                    <label htmlFor="category">Category</label>
                     <select name="category" value={category} onChange={(e)=>setCategory((e.target.value))}>
                        <option value={''}>Select Category</option>
                        {categories.map((cat)=>(
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>                                 
                    {/* <input type="text" name='category' onChange={(e)=>setCategory(e.target.value)} value={category} /> */}
                </div>
                <div className="brand">                
                    <label htmlFor="brand">Brand</label>
                    {allBrands.length !== 0 ? allBrands.map((b,i)=>(    
                        <Fragment key={i}>
                            <label htmlFor={b}>{b}</label>
                            <input id={b} type="checkbox" name='brand' onChange={handleBrand} value={b} checked={brand.includes(b)} />
                        </Fragment>
                    )): null}
                </div>
                <div className="min-price">                
                    <label htmlFor="minPrice">Min Price</label>
                    <input type="text" name='minPrice' onChange={(e)=>setMinPrice(e.target.value)} value={minPrice} />
                </div>
                <div className="max-price">                
                    <label htmlFor="maxPrice">Max Price</label>
                    <input type="text" name='maxPrice' onChange={(e)=>setMaxPrice(e.target.value)} value={maxPrice} />
                </div>
            </div>
        </div>
    </>
  )
}

export default FilterProducts
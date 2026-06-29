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
            <div className="filter-card">
                <div className="filter-header">
                    <h4>Filters</h4>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="filter-header-icon"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
                </div>
                
                <div className="filter-section">   
                    <label htmlFor="category" className="filter-label">Category</label>
                    <div className="select-wrapper">
                        <select name="category" id="category" className="filter-select" value={category} onChange={(e)=>setCategory((e.target.value))}>
                            <option value={''}>All Categories</option>
                            {categories.map((cat)=>(
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="filter-section">                
                    <label className="filter-label">Brands</label>
                    <div className="brands-list-container">
                        {allBrands && allBrands.length !== 0 ? allBrands.map((b,i)=>(    
                            <label key={i} className="checkbox-container" htmlFor={b}>
                                <input id={b} type="checkbox" name='brand' onChange={handleBrand} value={b} checked={brand.includes(b)} />
                                <span className="checkbox-checkmark"></span>
                                <span className="checkbox-label">{b}</span>
                            </label>
                        )): <span className="no-brands-text">No brands available</span>}
                    </div>
                </div>

                <div className="filter-section price-range-section">                
                    <label className="filter-label">Price Range</label>
                    <div className="price-inputs">
                        <div className="price-input-wrapper">
                            <span className="price-currency">$</span>
                            <input type="text" name='minPrice' placeholder="Min" onChange={(e)=>setMinPrice(e.target.value)} value={minPrice} className="price-field" />
                        </div>
                        <span className="price-divider">-</span>
                        <div className="price-input-wrapper">
                            <span className="price-currency">$</span>
                            <input type="text" name='maxPrice' placeholder="Max" onChange={(e)=>setMaxPrice(e.target.value)} value={maxPrice} className="price-field" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default FilterProducts
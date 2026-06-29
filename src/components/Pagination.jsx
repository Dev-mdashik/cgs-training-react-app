import React from 'react'

const Pagination = ({limit, setLimit, page, setPage, products}) => {
    // console.log('products',products)
  return (
    <>
        <div className="pagination-container">
            <div className="page-limit-selector">
                <span className="limit-label">Show:</span>
                <div className="limit-select-wrapper">
                    <select name="limit" value={limit} onChange={(e)=>setLimit(Number(e.target.value))} className="limit-select">
                        <option value={10}>10 Items</option>
                        <option value={20}>20 Items</option>
                        <option value={30}>30 Items</option>
                        <option value={40}>40 Items</option>
                    </select>
                </div>
            </div>           
            <div className="page-number-buttons">
                {products?.totalPages > 0 && Array.from({length: products.totalPages}, (_, index) => {
                    const pageNum = index + 1;
                    const isActive = Number(page) === pageNum;
                    return (
                        <button 
                            key={index} 
                            onClick={()=>setPage(pageNum)} 
                            name='page' 
                            value={page}
                            className={`pagination-btn ${isActive ? 'active' : ''}`}
                        >
                            {pageNum}
                        </button>
                    );
                })}
            </div>
        </div>
    </>
  )
}

export default Pagination
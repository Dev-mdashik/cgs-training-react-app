import React from 'react'

const Pagination = ({limit, setLimit, page, setPage, products}) => {
    // console.log('products',products)
  return (
    <>
        <div className="pagination" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div className="page-limit">
                <select name="limit" value={limit} onChange={(e)=>setLimit((e.target.value))}>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={30}>30</option>
                    <option value={40}>40</option>
                </select>
            </div>           
            <div className="page-number">
                {Array.from({length: products.totalPages}, (_, index) => (
                    <button key={index} onClick={()=>setPage(index + 1)} name='page' value={page}> {index + 1}</button>
                ))}
            </div>
        </div>
    </>
  )
}

export default Pagination
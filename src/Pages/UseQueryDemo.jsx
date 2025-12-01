import React from 'react'
import { useQuery } from '@tanstack/react-query'

const UseQueryDemo = () => {

const fetchData  = async ()=>{
    const res = await fetch("https://dummyjson.com/products");
    return res.json();
};

const {data, isLoading, isError, error}  = useQuery({queryKey: ['products'], queryFn: fetchData});

if(isError){
    return <h2>Error: {error.message}</h2>
}else if(isLoading){
    return <h2>Loading...</h2>
}

  return (
    <>
      {data.products.map((item)=>(
        <div key={item.id} style={{border: "1px solid gray", margin: "10px", padding: "10px"}}>
            <h3>{item.title}</h3>
            <img src={item.thumbnail} alt={item.title} width="200" />
            <p>{item.description}</p>
            <strong>Price: ${item.price}</strong>
        </div>
        ))};
    </>
  )
}

export default UseQueryDemo

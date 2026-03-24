import React, { useEffect, useState } from 'react'
import Loader from './Loader';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const Getproducts = () => {


    //Initialize hooks to help you manage the state of your application
    const[products,setProducts]=useState([]);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState("");

    //Declare the navigate hook
    const navigate = useNavigate()

    //Below we specify the image based url
    const img_url = "https://tabbyondego.alwaysdata.net/static/images/"

    //Create a function to help you fetch the products from your API
    const fetchProducts =async()=>{
      try{
          //Update the loading hook
          setLoading(true)

          //Interact with your endpoint for fetching the products
          const response =await axios.get("https://tabbyondego.alwaysdata.net/api/get_products")

          //Update the products hook with the response given from the API
          setProducts(response.data)

          //Set the loading hook back to default
          setLoading(false)
      }
      catch(error){
        //If there is an error 
        //set the loading hook back to detault
        setLoading(false)

        //Update the error hook with a message
        setError(error.message)
      }
    }

    //We shall use the useEffect hook. This hook enables us to automatically rerender new features incase of any changes
    useEffect(()=>{
      fetchProducts()
    },[])
    // console.log(products)

  return (
    <div className='row bgimage'>
      <h1 className="text-danger">Available clothes</h1>
        {loading && <Loader/>}
        <h4 className="text-danger">{error}</h4>

        {/* map the products fetched from rhe API to the user interface */}

        {products.map((product) => (
                 <div className="col-md-3 justify-content-center mb-3">
           <div className="card shadow mx-auto">
             <img 
             src={img_url+product.product_photo}
             alt="product name"
             className='product_img mt-5' />

             <div className="card-body">
              <h5 className="text-primary"> {product.product_name}</h5>

              <p className="text-dark"> {product.product_description.slice(0,20)}...</p>

              <h4 className="text-danger">Kes {product.product_cost}</h4>

              <button className='btn btn-outline-info' onClick={()=>navigate("/makepayment", {state:{product}})}>Purchase Now</button>
             </div>
           </div>
        </div>
        ))}
        <Footer/>
    </div>
  )
}

export default Getproducts;
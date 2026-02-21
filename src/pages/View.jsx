import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useParams } from 'react-router-dom';
import { useEffect,useState } from 'react';
import { Link,useNavigate  } from 'react-router-dom';


function View() {
  const {id}=useParams();
  console.log("useparam id",id) 
  
  const[singleProduct,setSingleProduct]=useState("")  //state var n fnc
  const [user_id,setUser_id] = useState("")
  const [qty,setQty] = useState(1)

  const nav=useNavigate();
  

  
  useEffect(()=>{
    const data= JSON.parse(localStorage.getItem("product"))
    console.log("data working in view page",data)
    const single=data.filter((item)=>{
     return item.p_id==id;
    })
    console.log("single view",single)
    setSingleProduct(...single) 
 },[]);
 console.log("single product",singleProduct)


 useEffect(()=>{
  const session_id = JSON.parse(localStorage.getItem("session"))
  const user_Sid = session_id[0]?.user_id; 
   console.log("retrived userid in shop",user_Sid)
   setUser_id(user_Sid)
}, [])

let initialvalue;
if(localStorage.getItem("myCart")===null){
  initialvalue=[]
}else{
  initialvalue=JSON.parse(localStorage.getItem("myCart"))
}
console.log("mycart initialvalue",initialvalue)

const [cart,setCart]=useState(initialvalue)
console.log(cart)
console.log("working.. cart",cart)



 const handleAddtoCart = async(p_id,unitPrice) => {
  
  const existingItemIndex = cart.findIndex(item => item.p_id === p_id);
  
  if (existingItemIndex !== -1) {
    // if item is there in cart, update its quantity
    const updatedCart = [...cart];
    updatedCart[existingItemIndex].qty += qty;    //qty+1
    updatedCart[existingItemIndex].price = updatedCart[existingItemIndex].qty * unitPrice; 
    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  } else{

  var cart_id = 111;   //initialize the new id
  cart_id = cart.length> 0 ? cart[cart.length - 1]["cart_id"] + 1 : cart_id;
  console.log("New cart ID:", cart_id); 
  

  const new_products = {                              //4.merge all state variable inside the new_data
    cart_id:cart_id,            
    user_id:user_id,
    p_id:p_id,
    price:unitPrice*qty,
    qty:qty
 
  } 
  console.log("new product",new_products)

  setCart([...cart,new_products]);

 await localStorage.setItem("myCart",JSON.stringify(cart))
console.log("new cart",cart) 
};

alert("Added to  Cart successfully")
nav("/cart")
};
console.log("after adding to cart",cart)

useEffect(()=>{
  localStorage.setItem("myCart", JSON.stringify(cart))               // 7. use Effect 
},[cart])

  return (
    <div style={{ display: "flex", justifyContent: "center" }}> 
      <Card sx={{ maxWidth: 345,margin:"100px" }} >
      <CardMedia
        sx={{ height: 200 }}
        component="img"
        image={singleProduct.imgSrc}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
        {singleProduct.label}
        </Typography>
        <Typography variant="h6" color="text.secondary">
         ₹{singleProduct.unitPrice}
        </Typography>
      </CardContent>
      <CardActions>
      <Button variant="outlined" size="small" onClick={() => handleAddtoCart(singleProduct.p_id,singleProduct.unitPrice)}>Add to Cart
        </Button>
        <Button variant="outlined" size="small">
        <Link style={{textDecoration:"none"}} to={"/shop"}> Shop More</Link>
        </Button>
      </CardActions>
    </Card>
    </div>
  )
}

export default View
import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import chickentreats from '../images/chickentreats.jpeg';
import petbed from "../images/petbed.jpeg"
import petbelt from "../images/petbelt.jpeg"
import petblanket from "../images/petblanket.jpeg"
import petbrushes from "../images/petbrushes.jpeg"
import petcloth from "../images/petcloth.jpeg"
import petfood from "../images/petfood.jpeg"
import petfoodbowl from "../images/petfoodbowl.jpeg"
import petgrooming from "../images/petgrooming.jpeg"
import pethairblower from '../images/pethairblower.jpeg';
import petnailcutters from '../images/petnailcutters.jpeg';
import petnailtrimmer from '../images/petnailtrimmer.jpeg';
import pettowel from '../images/pettowel.jpeg';
import { Link } from 'react-router-dom';
import { useState} from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; 



export default function Shop() {

  const imageKeys=[
    {p_id:101,imgSrc:chickentreats, label:'Chicken Treats', unitPrice:'189'},
    {p_id:102,imgSrc:petbed, label:'Pet Bed',unitPrice:'549'},
    {p_id:103,imgSrc:petbelt ,label:'Pet Collars', unitPrice:'60'},
    {p_id:104,imgSrc:petblanket,label:'Pet Blanket',unitPrice:'229'},
    {p_id:105,imgSrc:petbrushes,label:'Pet Brushes',unitPrice:'179'},
    {p_id:106,imgSrc:petcloth,label:'Pet Cloth',unitPrice:'269'},
    {p_id:107,imgSrc:petfood,label:'Pet Food',unitPrice:'199'},
    {p_id:108,imgSrc:petfoodbowl,label:'Pet Food Bowl', unitPrice:'170'},
    {p_id:109,imgSrc:petgrooming,label:'Pet Grooming',unitPrice:'180'},
    {p_id:110,imgSrc:pethairblower,label:'Pet Hair Blower',unitPrice:'289'},
    {p_id:111,imgSrc:petnailcutters,label:'Pet Nail Cutters',unitPrice:'175'},
    {p_id:112,imgSrc:petnailtrimmer,label:'Pet Nail Trimmer',unitPrice:'199'},
    {p_id:113,imgSrc:pettowel,label:'Pet Towel',unitPrice:'159'}
  
  ];

  const [image,setImage] = useState("")
  const [label,setLabel] = useState("")
  const [qty,setQty] = useState(1)
  const [price,setPrice] = useState("")
  const [user_id,setUser_id] = useState("")
 


  const nav=useNavigate();


  useEffect(() => {
    localStorage.setItem("product", JSON.stringify(imageKeys));
  }, []);
console.log('product')
//use effect( fetch the user_id after loging in)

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
  cart_id=cart.length> 0 ? cart[cart.length - 1]["cart_id"] + 1 : cart_id;
  console.log("New cart ID:", cart_id); //working..
  

  const new_product={                                               //4.merge all state variable inside the new_data
    cart_id:cart_id,        
    user_id:user_id,
    p_id:p_id,
    price:unitPrice*qty,
    qty:qty
 
  } 

  console.log("new product",new_product)
  setCart([...cart,new_product]);

 await localStorage.setItem("myCart",JSON.stringify(cart))//await

};

alert("Added to  Cart successfully")
nav("/cart")
};
console.log("after adding to cart",cart)

useEffect(()=>{
  localStorage.setItem("myCart", JSON.stringify(cart)) //7. use Effect 
},[cart])


  return (
    <> <h1 style={{textAlign:"center",padding:"20px",fontFamily:"arial",color:'#3e76f5',fontSize:"30px"}}>Shop</h1>

    <Divider sx={{margin:"29px"}}></Divider>

      <div style={{display:'flex',flexDirection:"row" ,flexWrap:"wrap",gap:"50px",justifyContent:"space-evenly" }}>
    {
      imageKeys.map((item,index)=>(
    <Card key={index} sx={{ maxWidth: 345, marginTop:"20px", marginLeft:"20px"}}>
        <CardMedia
       component="img"
        alt="pet-accessories"
        height="140"
        image={item.imgSrc}
        onChange={(e)=>setImage(e.target.value)} value={image}
      />
      {/* js here */}

      <CardContent>
        <Typography gutterBottom variant="h6" component="div" onChange={(e)=>setLabel(e.target.value)} value={label}>
        {item.label}
        </Typography>
        <Typography gutterBottom color="text.secondary" variant="h6" component="div" onChange={(e)=>setPrice(e.target.value)} value={price}>
        ₹{item.unitPrice}
        </Typography>
      </CardContent>
      <CardActions>
        <Button variant="outlined" size="small">
          <Link style={{textDecoration:"none"}}  to={`/view/${item.p_id}`}>View</Link></Button>
        <Button variant="outlined" size="small" onClick={() => handleAddtoCart(item.p_id,item.unitPrice)} > Add to cart </Button>
      </CardActions>
    </Card>
    ))}
    </div>
    </>
  );
}




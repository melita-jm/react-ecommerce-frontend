import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';

import chickentreats from '../images/chickentreats.jpeg';
import petbed from "../images/petbed.jpeg";
import petbelt from "../images/petbelt.jpeg";
import petblanket from "../images/petblanket.jpeg";
import petbrushes from "../images/petbrushes.jpeg";
import petcloth from "../images/petcloth.jpeg";
import petfood from "../images/petfood.jpeg";
import petfoodbowl from "../images/petfoodbowl.jpeg";
import petgrooming from "../images/petgrooming.jpeg";
import pethairblower from '../images/pethairblower.jpeg';
import petnailcutters from '../images/petnailcutters.jpeg';
import petnailtrimmer from '../images/petnailtrimmer.jpeg';
import pettowel from '../images/pettowel.jpeg';

import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const imageKeys = [
  {p_id:101,imgSrc:chickentreats,label:'Chicken Treats',unitPrice:'189'},
  {p_id:102,imgSrc:petbed,label:'Pet Bed',unitPrice:'549'},
  {p_id:103,imgSrc:petbelt,label:'Pet Collars',unitPrice:'60'},
  {p_id:104,imgSrc:petblanket,label:'Pet Blanket',unitPrice:'229'},
  {p_id:105,imgSrc:petbrushes,label:'Pet Brushes',unitPrice:'179'},
  {p_id:106,imgSrc:petcloth,label:'Pet Cloth',unitPrice:'269'},
  {p_id:107,imgSrc:petfood,label:'Pet Food',unitPrice:'199'},
  {p_id:108,imgSrc:petfoodbowl,label:'Pet Food Bowl',unitPrice:'170'},
  {p_id:109,imgSrc:petgrooming,label:'Pet Grooming',unitPrice:'180'},
  {p_id:110,imgSrc:pethairblower,label:'Pet Hair Blower',unitPrice:'289'},
  {p_id:111,imgSrc:petnailcutters,label:'Pet Nail Cutters',unitPrice:'175'},
  {p_id:112,imgSrc:petnailtrimmer,label:'Pet Nail Trimmer',unitPrice:'199'},
  {p_id:113,imgSrc:pettowel,label:'Pet Towel',unitPrice:'159'}
];

export default function Shop() {

  const [qty] = useState(1);

  const nav = useNavigate();

  // Retrieve logged-in user ID
  const session_id = JSON.parse(localStorage.getItem("session"));
  const user_id = session_id?.[0]?.user_id;

  // Store product details in localStorage
  useEffect(() => {
    localStorage.setItem("product", JSON.stringify(imageKeys));
  }, []);

  // Retrieve existing cart
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("myCart")) || [];
  });

  // Add to Cart functionality
  const handleAddtoCart = (p_id, unitPrice) => {

    const existingItemIndex = cart.findIndex(
      item => item.p_id === p_id
    );

    let updatedCart;

    if (existingItemIndex !== -1) {

      // Update quantity if product already exists
      updatedCart = cart.map((item, index) => {

        if (index === existingItemIndex) {

          const updatedQty = item.qty + qty;

          return {
            ...item,
            qty: updatedQty,
            price: updatedQty * unitPrice
          };
        }

        return item;
      });

    } else {

      // Generate new cart ID
      const cart_id = cart.length > 0
        ? Math.max(...cart.map(item => item.cart_id)) + 1
        : 111;

      const new_product = {
        cart_id: cart_id,
        user_id: user_id,
        p_id: p_id,
        price: unitPrice * qty,
        qty: qty
      };

      updatedCart = [...cart, new_product];
    }

    // Save updated cart before navigation
    setCart(updatedCart);

    localStorage.setItem(
      "myCart",
      JSON.stringify(updatedCart)
    );

    alert("Added to Cart successfully");

    nav("/cart");
  };

  return (

    // Responsive main container
    <Box
      sx={{
        width: "100%",
        flex: 1,
        boxSizing: "border-box",

        padding: {
          xs: "10px",
          sm: "20px",
          md: "25px"
        },

        paddingBottom: "40px"
      }}
    >

      {/* Responsive Shop heading */}
      <Box
        component="h1"
        sx={{
          textAlign: "center",

          padding: {
            xs: "15px",
            md: "20px"
          },

          fontFamily: "arial",
          color: '#3e76f5',

          fontSize: {
            xs: "24px",
            sm: "28px",
            md: "30px"
          },

          margin: 0
        }}
      >
        Shop
      </Box>

      <Divider
        sx={{
          margin: {
            xs: "15px 5px",
            sm: "20px 15px",
            md: "29px"
          }
        }}
      />

      {/* Responsive product grid */}
      <Box
        sx={{
          display: "grid",

          gridTemplateColumns: {
            xs: "repeat(1, minmax(0, 1fr))",

            "@media (min-width: 480px)": {
              // Breakpoint handled below
            },

            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
            xl: "repeat(5, minmax(0, 1fr))"
          },

          gap: {
            xs: "20px",
            sm: "25px",
            md: "30px",
            lg: "40px"
          },

          width: "100%",
          maxWidth: "1600px",
          margin: "0 auto",
          justifyItems: "center",
          alignItems: "stretch"
        }}
      >

        {imageKeys.map((item) => (

          <Card
            key={item.p_id}
            sx={{
              width: "100%",
              maxWidth: "345px",
              minWidth: 0,
              boxSizing: "border-box",

              display: "flex",
              flexDirection: "column"
            }}
          >

            {/* Responsive product image */}
            <CardMedia
              component="img"
              alt={item.label}
              image={item.imgSrc}

              sx={{
                width: "100%",

                height: {
                  xs: "180px",
                  sm: "160px",
                  md: "140px"
                },

                objectFit: "cover"
              }}
            />

            {/* Product details */}
            <CardContent
              sx={{
                flexGrow: 1,

                padding: {
                  xs: "12px",
                  sm: "16px"
                }
              }}
            >

              {/* Product name */}
              <Typography
                gutterBottom
                variant="h6"
                component="div"

                sx={{
                  fontSize: {
                    xs: "17px",
                    sm: "18px",
                    md: "20px"
                  },

                  overflowWrap: "break-word"
                }}
              >
                {item.label}
              </Typography>

              {/* Product price */}
              <Typography
                gutterBottom
                color="text.secondary"
                variant="h6"
                component="div"

                sx={{
                  fontSize: {
                    xs: "16px",
                    sm: "18px",
                    md: "20px"
                  }
                }}
              >
                ₹{item.unitPrice}
              </Typography>

            </CardContent>

            {/* Responsive action buttons */}
            <CardActions
              disableSpacing
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",

                padding: {
                  xs: "10px",
                  sm: "12px",
                  md: "8px"
                }
              }}
            >

              <Button
                variant="outlined"
                size="small"
                component={Link}
                to={`/view/${item.p_id}`}

                sx={{
                  textDecoration: "none",

                  fontSize: {
                    xs: "12px",
                    sm: "13px"
                  },

                  flex: {
                    xs: 1,
                    sm: "0 1 auto"
                  },

                  whiteSpace: "nowrap"
                }}
              >
                View
              </Button>

              <Button
                variant="outlined"
                size="small"

                onClick={() =>
                  handleAddtoCart(item.p_id, item.unitPrice)
                }

                sx={{
                  fontSize: {
                    xs: "12px",
                    sm: "13px"
                  },

                  flex: {
                    xs: 1,
                    sm: "0 1 auto"
                  },

                  whiteSpace: "nowrap"
                }}
              >
                Add to cart
              </Button>

            </CardActions>

          </Card>

        ))}

      </Box>

    </Box>
  );
}
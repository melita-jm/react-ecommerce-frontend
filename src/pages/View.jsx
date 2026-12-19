import * as React from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function View() {

  const { id } = useParams();

  const [singleProduct, setSingleProduct] = useState(null);
  const [qty] = useState(1);

  const nav = useNavigate();

  // Retrieve product details
  useEffect(() => {

    const data = JSON.parse(
      localStorage.getItem("product")
    ) || [];

    const single = data.find(
      (item) => String(item.p_id) === String(id)
    );

    setSingleProduct(single || null);

  }, [id]);

  // Retrieve logged-in user ID
  const session_id = JSON.parse(
    localStorage.getItem("session")
  );

  const user_id = session_id?.[0]?.user_id;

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

      // Generate unique cart ID
      const cart_id = cart.length > 0
        ? Math.max(...cart.map(item => item.cart_id)) + 1
        : 111;

      const new_products = {
        cart_id: cart_id,
        user_id: user_id,
        p_id: p_id,
        price: unitPrice * qty,
        qty: qty
      };

      updatedCart = [...cart, new_products];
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
        flex: 1,
        width: "100%",
        boxSizing: "border-box",

        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        padding: {
          xs: "25px 15px",
          sm: "50px 25px",
          md: "100px 30px"
        }
      }}
    >

      {singleProduct ? (

        <Card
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
            image={singleProduct.imgSrc}
            alt={singleProduct.label}

            sx={{
              width: "100%",

              height: {
                xs: "180px",
                sm: "190px",
                md: "200px"
              },

              objectFit: "cover"
            }}
          />

          {/* Responsive product details */}
          <CardContent
            sx={{
              padding: {
                xs: "12px",
                sm: "16px",
                md: "16px"
              }
            }}
          >

            {/* Product name */}
            <Typography
              gutterBottom
              variant="h5"
              component="div"

              sx={{
                fontSize: {
                  xs: "20px",
                  sm: "22px",
                  md: "24px"
                },

                overflowWrap: "break-word"
              }}
            >
              {singleProduct.label}
            </Typography>

            {/* Product price */}
            <Typography
              variant="h6"
              color="text.secondary"

              sx={{
                fontSize: {
                  xs: "17px",
                  sm: "18px",
                  md: "20px"
                }
              }}
            >
              ₹{singleProduct.unitPrice}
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

              onClick={() =>
                handleAddtoCart(
                  singleProduct.p_id,
                  singleProduct.unitPrice
                )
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
              Add to Cart
            </Button>

            <Button
              variant="outlined"
              size="small"
              component={Link}
              to="/shop"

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
              Shop More
            </Button>

          </CardActions>

        </Card>

      ) : (

        // Display message if product is unavailable
        <Box
          sx={{
            textAlign: "center",
            padding: "20px"
          }}
        >

          <Typography
            variant="h6"
            sx={{
              marginBottom: "20px"
            }}
          >
            Product not found
          </Typography>

          <Button
            variant="outlined"
            component={Link}
            to="/shop"
          >
            Go To Shop
          </Button>

        </Box>

      )}

    </Box>
  );
}

export default View;
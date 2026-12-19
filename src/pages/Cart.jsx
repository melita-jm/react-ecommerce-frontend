import * as React from "react";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import Divider from "@mui/material/Divider";
import { useState, useEffect } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

// Responsive product container
const DemoPaper = styled(Paper)(({ theme }) => ({
  width: "100%",
  height: "auto",
  boxSizing: "border-box",
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: "center",
}));

function Cart() {

  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let storedCart = JSON.parse(localStorage.getItem("myCart"));
    setCart(storedCart || []);
  }, []);

  console.log("cart", cart);

  useEffect(() => {
    let storedProducts = JSON.parse(localStorage.getItem("product"));
    setProducts(storedProducts || []);
  }, []);

  console.log("retrieved product", products);

  // Function to remove item from the cart
  const handleRemoveFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.cart_id !== id);
    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  };

  // Function to increase quantity
  const handleIncrement = (id) => {
    const updatedCart = cart.map((item) => {
      if (item.cart_id === id) {

        const product = products.find(
          (productItem) => productItem.p_id === item.p_id
        );

        if (product) {
          const updatedQty = item.qty + 1;
          const updatedPrice = updatedQty * product.unitPrice;

          return {
            ...item,
            qty: updatedQty,
            price: updatedPrice
          };
        }
      }

      return item;
    });

    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  };

  // Function to decrease quantity
  const handleDecrement = (id) => {
    const updatedCart = cart.map((item) => {
      if (item.cart_id === id && item.qty > 1) {

        const product = products.find(
          (productItem) => productItem.p_id === item.p_id
        );

        if (product) {
          const updatedQty = item.qty - 1;
          const updatedPrice = updatedQty * product.unitPrice;

          return {
            ...item,
            qty: updatedQty,
            price: updatedPrice
          };
        }
      }

      return item;
    });

    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  };

  return (

    <Box
      sx={{
        width: "100%",
        boxSizing: "border-box",
        flex: 1,
        padding: {
          xs: "10px",
          sm: "20px",
          md: "25px"
        },
        paddingBottom: "40px"
      }}
    >

      {/* Cart heading */}
      <Box
        component="h1"
        sx={{
          textAlign: "center",
          padding: {
            xs: "15px",
            md: "20px"
          },
          fontFamily: "arial",
          color: "#3e76f5",
          fontSize: {
            xs: "24px",
            sm: "28px",
            md: "30px"
          },
          margin: 0
        }}
      >
        My Cart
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

      {/* Responsive cart container */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: {
            xs: "20px",
            sm: "30px",
            md: "50px"
          },
          alignItems: "center",
          width: "100%",
          maxWidth: "1400px",
          margin: "0 auto"
        }}
      >

        {cart.length > 0 ? (

          cart.map((item) => {

            const product = products.find(
              (productItem) => productItem.p_id === item.p_id
            );

            return (

              <Box
                key={item.cart_id}
                sx={{
                  width: "100%",
                  minWidth: 0
                }}
              >

                <Stack
                  direction={{
                    xs: "column",
                    lg: "row"
                  }}
                  spacing={2}
                  alignItems="center"
                  sx={{
                    width: "100%"
                  }}
                >

                  <DemoPaper
                    variant="elevation"
                    sx={{
                      display: "flex",
                      flexDirection: {
                        xs: "column",
                        sm: "row"
                      },
                      alignItems: "center",
                      flex: 1,
                      minWidth: 0,
                      padding: {
                        xs: "15px",
                        md: "10px"
                      },
                      gap: {
                        xs: "15px",
                        md: "10px"
                      }
                    }}
                  >

                    {/* Product image */}
                    <Box
                      component="img"
                      src={product?.imgSrc}
                      alt={product?.label || "Product"}
                      sx={{
                        width: {
                          xs: "90px",
                          sm: "65px",
                          md: "50px"
                        },
                        height: {
                          xs: "90px",
                          sm: "65px",
                          md: "50px"
                        },
                        objectFit: "contain",
                        flexShrink: 0
                      }}
                    />

                    {/* Product details */}
                    <Box
                      sx={{
                        flexGrow: 1,
                        minWidth: 0,
                        width: "100%",
                        display: "flex",
                        flexDirection: {
                          xs: "column",
                          sm: "row"
                        },
                        flexWrap: "wrap",
                        justifyContent: "space-evenly",
                        alignItems: "center",
                        gap: {
                          xs: "10px",
                          md: "15px"
                        }
                      }}
                    >

                      {/* Product name */}
                      <Box
                        sx={{
                          fontSize: {
                            xs: "16px",
                            md: "14px"
                          },
                          overflowWrap: "anywhere"
                        }}
                      >
                        {product?.label || "Product unavailable"}
                      </Box>

                      {/* Quantity controls */}
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >

                        <b>Quantity:</b>

                        <IconButton
                          aria-label="Decrease quantity"
                          size="small"
                          onClick={() =>
                            handleDecrement(item.cart_id)
                          }
                        >
                          <RemoveIcon />
                        </IconButton>

                        <Box
                          component="p"
                          sx={{
                            margin: "0 10px"
                          }}
                        >
                          {item.qty}
                        </Box>

                        <IconButton
                          aria-label="Increase quantity"
                          size="small"
                          onClick={() =>
                            handleIncrement(item.cart_id)
                          }
                        >
                          <AddIcon />
                        </IconButton>

                      </Box>

                      {/* Product price */}
                      <Box>
                        <b>Price:</b> ₹{item.price}
                      </Box>

                    </Box>

                  </DemoPaper>

                  {/* Responsive action buttons */}
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: {
                        xs: "column",
                        sm: "row"
                      },
                      justifyContent: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                      width: {
                        xs: "100%",
                        lg: "auto"
                      },
                      flexShrink: 0
                    }}
                  >

                    <Button
                      variant="outlined"
                      size="small"
                      component={Link}
                      to={`/view/${item.p_id}`}
                      sx={{
                        width: {
                          xs: "100%",
                          sm: "auto"
                        },
                        textDecoration: "none"
                      }}
                    >
                      View
                    </Button>

                    <Button
                      variant="outlined"
                      size="small"
                      component={Link}
                      to="/shop"
                      sx={{
                        width: {
                          xs: "100%",
                          sm: "auto"
                        },
                        textDecoration: "none",
                        whiteSpace: "nowrap"
                      }}
                    >
                      Shop more
                    </Button>

                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() =>
                        handleRemoveFromCart(item.cart_id)
                      }
                      sx={{
                        color: "red",
                        width: {
                          xs: "100%",
                          sm: "auto"
                        }
                      }}
                      startIcon={<DeleteIcon />}
                    >
                      Remove
                    </Button>

                  </Box>

                </Stack>

              </Box>

            );
          })

        ) : (

          /* Empty cart */
          <Box
            sx={{
              textAlign: "center",
              width: "100%",
              padding: {
                xs: "20px 0",
                md: "30px 0"
              }
            }}
          >

            <Box>
              Cart is empty !
            </Box>

            <Box
              sx={{
                margin: "35px 0 1px"
              }}
            >

              <Button
                variant="outlined"
                size="small"
                component={Link}
                to="/shop"
                sx={{
                  textDecoration: "none"
                }}
              >
                Go To Shop
              </Button>

            </Box>

          </Box>

        )}

      </Box>

    </Box>

  );
}

export default Cart;
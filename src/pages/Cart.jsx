import * as React from "react";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import Divider from "@mui/material/Divider";
import { useState, useEffect } from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { useParams } from "react-router-dom";

const DemoPaper = styled(Paper)(({ theme }) => ({
  width: "1000px",
  height: "20px",
  padding: theme.spacing(2),
  ...theme.typography.body2,
  textAlign: "center",
}));

function Cart() {
  const { id } = useParams(); // destructuring  gives only number
  console.log(id);

  const [cart, setCart] = useState("");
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

  //Function to remove item from the cart
  const handleRemoveFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.cart_id !== id);
    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  };

  const handleIncrement = (id) => {
    const updatedCart = cart.map((item) => {
      if (item.cart_id === id) {
        // Find the product corresponding to the cart item
        const product = products.find(
          (productItem) => productItem.p_id === item.p_id
        );
        if (product) {
          const updatedQty = item.qty + 1;
          const updatedPrice = updatedQty * product.unitPrice; // Use unitPrice from product key from local storage
          return { ...item, qty: updatedQty, price: updatedPrice };
        }
      }
      return item;
    });
    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  };

  const handleDecrement = (id) => {
    const updatedCart = cart.map((item) => {
      if (item.cart_id === id && item.qty > 1) {
        // Find the product corresponding to the cart item
        const product = products.find(
          (productItem) => productItem.p_id === item.p_id
        );
        if (product) {
          const updatedQty = item.qty - 1;
          const updatedPrice = updatedQty * product.unitPrice; // Use unitPrice from product key from local storage
          return { ...item, qty: updatedQty, price: updatedPrice };
        }
      }
      return item;
    });
    setCart(updatedCart);
    localStorage.setItem("myCart", JSON.stringify(updatedCart));
  };

  return (
    <div>
      <div style={{ margin: "0px auto 390px" }}>
        <h1
          style={{
            textAlign: "center",
            padding: "20px",
            fontFamily: "arial",
            color: "#3e76f5",
            fontSize: "30px",
          }}
        >
          My Cart
        </h1>
        <Divider sx={{ margin: "29px" }}></Divider>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexWrap: "wrap",
            gap: "50px",
            alignItems: "center",
          }}
        >
          {cart.length > 0 ? (
            cart.map((item) => {
              const product = products.find(
                (productItem) => productItem.p_id === item.p_id
              );
              return (
                <>
                  <div key={item.cart_id}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <DemoPaper
                        variant="elevation"
                        key={item.cart_id}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          padding: "10px",
                          gap: "10px",
                        }}
                      >
                        <img
                          src={product.imgSrc}
                          alt={product.label}
                          style={{
                            maxWidth: "50px",
                            maxHeight: "50px",
                            verticalAlign: "middle",
                          }}
                        />
                        <div
                          style={{
                            flexGrow: 1,
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "space-evenly",
                          }}
                        >
                          <div>{product.label}</div>

                          <div
                            style={{ display: "flex", alignItems: "center" }}
                          >
                            <div>
                              <b>Quantity:</b>{" "}
                            </div>
                            <IconButton
                              aria-label="remove"
                              fontSize="small"
                              onClick={() => handleDecrement(item.cart_id)}
                            >
                              <RemoveIcon />
                            </IconButton>
                            <p style={{ margin: "0 10px" }}>{item.qty}</p>
                            <IconButton
                              aria-label="add"
                              fontSize="small"
                              onClick={() => handleIncrement(item.cart_id)}
                            >
                              <AddIcon />
                            </IconButton>
                          </div>

                          <div>
                            <b>Price:</b> ₹{item.price}
                          </div>
                        </div>
                      </DemoPaper>
                      <Button variant="outlined" size="small">
                        <Link
                          style={{ textDecoration: "none" }}
                          to={`/view/${item.p_id}`}
                        >
                          View
                        </Link>
                      </Button>
                      <Button variant="outlined" size="small">
                        <Link style={{ textDecoration: "none" }} to={"/shop"}>
                          Shop more
                        </Link>
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleRemoveFromCart(item.cart_id)}
                        sx={{ color: "red" }}
                        startIcon={<DeleteIcon />}
                      >
                        Remove
                      </Button>
                    </Stack>
                  </div>
                </>
              );
            })
          ) : (
            <div>
              <div>Cart is empty !</div>
              <div style={{ margin: "35px 0 1px" }}>
                <Button variant="outlined" size="small">
                  <Link style={{ textDecoration: "none" }} to={"/shop"}>
                    Go To Shop
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cart;

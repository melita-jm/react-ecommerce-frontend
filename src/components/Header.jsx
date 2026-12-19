import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import {Link, useNavigate, useLocation} from 'react-router-dom';
import PetsIcon from '@mui/icons-material/Pets';

const pages = [
  {name:"Home",path:"/"},
  {name:"Register",path:"/register"},
  {name:"Shop",path:"/shop"},
  {name:"Cart",path:"/cart"}
];

function Header() {

  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const nav = useNavigate();
  const location = useLocation();

  const session = JSON.parse(localStorage.getItem("session"));
  const isLoggedIn = session?.[0]?.user_id != null;

  // Hide Register after successful login
  const visiblePages = pages.filter(
    (page) => !isLoggedIn || page.name !== "Register"
  );

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("session");
    setAnchorElNav(null);
    alert("Logged out Successfully");
    nav("/", { replace: true });
  };

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  return (
    <AppBar position="static">

      <Container
        maxWidth={false}
        sx={{
          width: '100%',
          boxSizing: 'border-box',
          paddingLeft: {
            xs: '10px !important',
            sm: '16px !important'
          },
          paddingRight: {
            xs: '10px !important',
            sm: '16px !important'
          }
        }}
      >

        <Toolbar
          disableGutters
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            minHeight: {
              xs: '56px',
              sm: '64px'
            }
          }}
        >

          {/* Mobile and tablet navigation menu */}
          <Box
            sx={{
              display: {
                xs: 'flex',
                md: 'none'
              },
              alignItems: 'center',
              flexShrink: 0,
              marginRight: {
                xs: '5px',
                sm: '15px'
              }
            }}
          >

            <IconButton
              size="large"
              aria-label="Open navigation menu"
              aria-controls={
                anchorElNav ? "menu-appbar" : undefined
              }
              aria-haspopup="true"
              aria-expanded={Boolean(anchorElNav)}
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>

            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: {
                  xs: 'block',
                  md: 'none'
                }
              }}
            >

              {visiblePages.map((page) => (
                <MenuItem
                  key={page.name}
                  component={Link}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                >
                  <Typography
                    textAlign="center"
                    sx={{
                      fontSize: {
                        xs: '16px',
                        sm: '18px'
                      }
                    }}
                  >
                    {page.name}
                  </Typography>
                </MenuItem>
              ))}

              {/* Logout for mobile navigation */}
              {isLoggedIn && (
                <MenuItem onClick={handleLogout}>
                  <Typography
                    textAlign="center"
                    sx={{
                      fontSize: {
                        xs: '16px',
                        sm: '18px'
                      }
                    }}
                  >
                    Logout
                  </Typography>
                </MenuItem>
              )}

            </Menu>

          </Box>

          {/* PawPalace logo for all screen sizes */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'cursive',
              fontWeight: 700,
              fontSize: {
                xs: '20px',
                sm: '24px',
                md: '28px'
              },
              letterSpacing: {
                xs: '.1rem',
                sm: '.2rem',
                md: '.3rem'
              },
              color: 'inherit',
              textDecoration: 'none',
              flexShrink: 0,
              marginRight: {
                xs: 0,
                md: 2
              }
            }}
          >

            <PetsIcon
              sx={{
                marginRight: {
                  xs: 1,
                  sm: 1.5,
                  md: 2
                },
                fontSize: {
                  xs: '22px',
                  sm: '25px',
                  md: '28px'
                },
                marginTop: '2px'
              }}
            />

            PawPalace

          </Typography>

          {/* Desktop navigation */}
          <Box
            sx={{
              flexGrow: 1,
              display: {
                xs: 'none',
                md: 'flex'
              },
              alignItems: 'center',
              gap: {
                md: 1,
                lg: 3
              },
              marginLeft: {
                md: '15px',
                lg: '25px'
              }
            }}
          >

            {visiblePages.map((page) => (
              <Button
                key={page.name}
                component={Link}
                to={page.path}
                onClick={handleCloseNavMenu}
                sx={{
                  my: 2,
                  color: 'white',
                  display: 'block',
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  fontSize: {
                    md: '16px',
                    lg: '18px'
                  }
                }}
              >
                {page.name}
              </Button>
            ))}

            {/* Logout button displayed only after login */}
            {isLoggedIn && (
              <Button
                onClick={handleLogout}
                sx={{
                  my: 2,
                  color: 'white',
                  display: 'block',
                  whiteSpace: 'nowrap',
                  fontSize: {
                    md: '16px',
                    lg: '18px'
                  }
                }}
              >
                Logout
              </Button>
            )}

          </Box>

        </Toolbar>

      </Container>

    </AppBar>
  );
}

export default Header;
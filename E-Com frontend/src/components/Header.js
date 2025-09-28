import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Badge,
  IconButton,
  Container,
} from '@mui/material';
import { ShoppingCart, Store } from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/cartContext';

const Header = () => {
  const { getCartItemsCount } = useCart();
  const location = useLocation();

  return (
    <AppBar position="sticky" elevation={2}>
      <Container maxWidth="xl">
        <Toolbar>
          <Store sx={{ mr: 2 }} />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              flexGrow: 1,
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 'bold',
            }}
          >
            ShopEasy
          </Typography>
          
          <Button
            color="inherit"
            component={Link}
            to="/cart"
            startIcon={
              <Badge badgeContent={getCartItemsCount()} color="secondary">
                <ShoppingCart />
              </Badge>
            }
            sx={{
              backgroundColor: location.pathname === '/cart' ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            Cart
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
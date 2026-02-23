import { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button
} from "@mui/material";

/* Product Data */
const products = [
  { id: 1, name: "Laptop", price: 1200, available: true },
  { id: 2, name: "Smartphone", price: 800, available: false },
  { id: 3, name: "Headphones", price: 150, available: true },
  { id: 4, name: "Monitor", price: 400, available: false }
];

/* Product Card Component */
function ProductCard({ product }) {
  return (
    <Card sx={{ marginBottom: 2 }} data-testid="product-card">
      <CardContent>
        <Typography variant="h6">
          {product.name}
        </Typography>

        <Typography>
          ${product.price}
        </Typography>

        {product.available ? (
          <Typography color="green">
            In Stock
          </Typography>
        ) : (
          <Typography color="red">
            Out of Stock
          </Typography>
        )}
      </CardContent>
    </Card>
  );
}

/* Main App Component */
function App() {
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const filteredProducts = showAvailableOnly
    ? products.filter(product => product.available)
    : products;

  return (
    <Container maxWidth="sm">
      <>
        <Typography variant="h4" gutterBottom sx={{ marginTop: 3 }}>
          Product Dashboard
        </Typography>

        <Button
          variant="contained"
          onClick={() => setShowAvailableOnly(!showAvailableOnly)}
          sx={{ marginBottom: 3 }}
        >
          {showAvailableOnly ? "Show All Products" : "Show Available Only"}
        </Button>

        {filteredProducts.length === 0 ? (
          <Typography>No products available.</Typography>
        ) : (
          filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))
        )}
      </>
    </Container>
  );
}

export default App;

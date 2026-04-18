import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ProductDetails from './Component/ProductCard';
import ProductData from './Component/Prod_Data';

class App extends Component {
  constructor() {
    super();

    this.state = {
      category: "All",
      products: ProductData
    };
  }

  Category(cat) {
    this.setState({ category: cat });
  }

  render() {
    let filteredProducts;

    if (this.state.category === "All") {
      filteredProducts = this.state.products;
    } else {
      filteredProducts = this.state.products.filter(
        (p) => p.category === this.state.category
      );
    }

    return (
      <div className="container py-4">


        <h2 className="text-center bg-dark text-white mb-4">E-Commerce Store</h2>

        {/* buttons */}
        <div className="d-flex justify-content-center flex-wrap mb-4">
          <button className="btn btn-outline-dark m-1 px-4"
            onClick={() => this.Category("All")}>All</button>
          <button className="btn btn-outline-dark px-4 m-1"
            onClick={() => this.Category("Phones")}>Phones</button>
          <button className="btn btn-outline-dark m-1 px-4"
            onClick={() => this.Category("Shoes")}>Shoes</button>
          <button className="btn btn-outline-dark m-1 px-4"
            onClick={() => this.Category("Watches")}>Watches</button>
          <button className="btn btn-outline-dark m-1 px-4"
            onClick={() => this.Category("Clothes")}>Clothes</button>
        </div>


        <div className="row g-4">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <ProductDetails
                key={p.id}
                name={p.name}
                price={p.price}
                category={p.category}
              />
            ))
          ) : (
            <div className="text-center">
              <h4 className="text-danger">No Products Found</h4>
            </div>
          )}
        </div>

      </div>
    );
  }
}

export default App;
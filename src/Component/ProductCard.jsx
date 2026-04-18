import React, { Component } from 'react';

class ProductDetails extends Component {
    render() {
        return (
            <div className="col-md-4 col-sm-6">
                <div className="card shadow-lg h-100 border-1">
                    <div className="card-body text-center">
                        <h5 className="card-title">{this.props.name}</h5>
                        <p className="card-text text-success fw-bold">₹{this.props.price}</p>
                        <span className="badge bg-secondary">{this.props.category}</span>
                    </div>
                </div>
            </div>
        );
    }
}

export default ProductDetails;
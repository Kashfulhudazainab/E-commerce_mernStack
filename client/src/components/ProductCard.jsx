import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white dark:bg-[#2D1F22] rounded-2xl shadow-sm border border-brand-moss/10 overflow-hidden hover:shadow-md transition-all group">
      <Link to={`/product/${product._id}`}>
        <div className="h-64 overflow-hidden bg-gray-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>
      </Link>
      <div className="p-4 text-center">
        {/* Using your Plum color for titles */}
        <h3 className="text-brand-plum dark:text-brand-pink font-serif font-medium truncate px-2">
          {product.name}
        </h3>
        {/* Using your Moss color for the price */}
        <p className="text-brand-moss font-bold mt-1 text-lg">${product.price}</p>
        
        <Link 
          to={`/product/${product._id}`}
          className="mt-4 block w-full py-2 bg-brand-pink text-white rounded-lg text-sm font-semibold hover:bg-brand-plum transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
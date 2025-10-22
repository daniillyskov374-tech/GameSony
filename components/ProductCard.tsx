import React from 'react';
import { Product, AccountType } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, type: AccountType) => void;
  style: React.CSSProperties;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, style }) => {
  return (
    <div className="animate-fade-in-up" style={style}>
      <div className="group relative bg-slate-800 rounded-lg overflow-hidden h-full flex flex-col shadow-lg transition-all duration-300 hover:shadow-blue-500/30 hover:-translate-y-2">
        <div 
          className="relative h-64 w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
          style={{ backgroundImage: `url(${product.imageUrl})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        </div>
        
        <div className="p-4 flex flex-col flex-grow z-10 -mt-16">
           <h3 className="text-xl font-bold text-white mb-1 truncate drop-shadow-lg">{product.name}</h3>
           <p className="text-sm text-blue-400 font-semibold mb-4">{product.category}</p>

          <div className="mt-auto space-y-3 pt-4">
            <button
              onClick={() => onAddToCart(product, AccountType.P2)}
              className="w-full bg-blue-600/90 backdrop-blur-sm text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 hover:bg-blue-500 ring-2 ring-transparent hover:ring-blue-400 flex justify-between items-center"
            >
              <span>Купить П2</span>
              <span className="text-lg font-black">{product.priceP2.toLocaleString()} ₽</span>
            </button>
            <button
              onClick={() => onAddToCart(product, AccountType.P3)}
              className="w-full bg-indigo-600/90 backdrop-blur-sm text-white font-bold py-2.5 px-4 rounded-lg transition-all duration-300 hover:bg-indigo-500 ring-2 ring-transparent hover:ring-indigo-400 flex justify-between items-center"
            >
              <span>Купить П3</span>
              <span className="text-lg font-black">{product.priceP3.toLocaleString()} ₽</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
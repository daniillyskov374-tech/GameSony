import React from 'react';
import { CartItem } from '../types';
import { CloseIcon, TrashIcon } from './icons';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveFromCart: (itemId: string) => void;
  onCheckout: () => void;
  isCheckingOut: boolean;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, cartItems, onRemoveFromCart, onCheckout, isCheckingOut }) => {
  const total = cartItems.reduce((sum, item) => {
    return sum + (item.type === 'П2' ? item.product.priceP2 : item.product.priceP3);
  }, 0);

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-slate-800 shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <header className="flex items-center justify-between p-6 border-b border-slate-700">
            <h2 className="text-2xl font-bold text-white">Корзина</h2>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Close cart"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </header>

          <div className="flex-grow p-6 overflow-y-auto">
            {cartItems.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-slate-400">Ваша корзина пуста.</p>
              </div>
            ) : (
              <ul className="space-y-4">
                {cartItems.map((item) => (
                  <li key={item.id} className="flex items-center space-x-4 bg-slate-700/50 p-3 rounded-lg">
                    <img src={item.product.imageUrl} alt={item.product.name} className="w-16 h-20 object-cover rounded-md" />
                    <div className="flex-grow">
                      <h3 className="text-white font-semibold truncate">{item.product.name}</h3>
                      <p className="text-sm text-slate-400">Тип: <span className="font-bold text-blue-400">{item.type}</span></p>
                      <p className="text-lg font-bold text-white">
                        {(item.type === 'П2' ? item.product.priceP2 : item.product.priceP3).toLocaleString()} ₽
                      </p>
                    </div>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-slate-500 hover:text-red-500 transition-colors p-2"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cartItems.length > 0 && (
            <footer className="p-6 border-t border-slate-700 bg-slate-900">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg text-slate-300">Итого:</span>
                <span className="text-3xl font-bold text-white">{total.toLocaleString()} ₽</span>
              </div>
              <button 
                onClick={onCheckout}
                disabled={isCheckingOut}
                className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 hover:bg-green-500 text-lg disabled:bg-green-800 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isCheckingOut ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Оформление...
                    </>
                ) : (
                    'Оформить заказ'
                )}
              </button>
            </footer>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
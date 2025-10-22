import React, { useState, useEffect, useMemo } from 'react';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Toast from './components/Toast';
import PersonalAccount from './components/PersonalAccount';
import { CartIcon, SearchIcon, NotFoundIcon, UserIcon } from './components/icons';
import { PRODUCTS } from './constants';
import { Product, CartItem, AccountType, ProductCategory } from './types';

type Page = 'store' | 'account';

const App: React.FC = () => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'All'>('All');
  const [isFiltering, setIsFiltering] = useState(true);
  
  const [currentPage, setCurrentPage] = useState<Page>('store');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);


  useEffect(() => {
    if (currentPage !== 'store') return;

    setIsFiltering(true);
    let result = products;

    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }

    if (searchTerm) {
      result = result.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    
    setTimeout(() => {
        setFilteredProducts(result);
        setIsFiltering(false);
    }, 100);

  }, [searchTerm, activeCategory, products, currentPage]);

  const handleAddToCart = (product: Product, type: AccountType) => {
    const newItem: CartItem = {
      product,
      type,
      id: `${product.id}-${type}-${Date.now()}`
    };
    setCartItems(prevItems => [...prevItems, newItem]);
    setTimeout(() => setIsCartOpen(true), 100);
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
        setCartItems([]);
        setIsCheckingOut(false);
        setIsCartOpen(false);
        setToastMessage('Заказ успешно оформлен!');
    }, 2000);
  }

  const toggleCart = () => setIsCartOpen(!isCartOpen);

  const categories = useMemo(() => ['All', ...Object.values(ProductCategory)], []);

  return (
    <div className="min-h-screen bg-transparent text-white">
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
      
      <header className="bg-slate-900/70 backdrop-blur-lg sticky top-0 z-30 shadow-lg shadow-black/20">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <button onClick={() => setCurrentPage('store')} className="flex items-center space-x-3 cursor-pointer">
            <svg className="w-9 h-9 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12.75 15.5V8.5H11.25V15.5H12.75ZM8.5 12.75V11.25H15.5V12.75H8.5Z"></path>
            </svg>
            <h1 className="text-2xl font-black text-white tracking-wide">GameSony</h1>
          </button>
          
          {currentPage === 'store' && (
            <div className="relative hidden md:block w-full max-w-sm">
                <input
                type="text"
                placeholder="Поиск игр..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                />
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
          )}

          <div className="flex items-center space-x-2">
            <button onClick={() => setCurrentPage('account')} className="relative p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                <UserIcon className="w-7 h-7" />
            </button>
            <button onClick={toggleCart} className="relative p-2 rounded-full hover:bg-slate-700/50 transition-colors">
                <CartIcon className="w-7 h-7" />
                {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold ring-2 ring-slate-800">
                    {cartItems.length}
                </span>
                )}
            </button>
          </div>
        </nav>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'store' ? (
          <>
            <div className="mb-8">
                <div className="relative md:hidden mb-6">
                    <input
                    type="text"
                    placeholder="Поиск игр..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                    <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400" />
                </div>
                
                <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
                {categories.map(category => (
                    <button
                    key={category}
                    onClick={() => setActiveCategory(category as ProductCategory | 'All')}
                    className={`px-4 py-2 text-sm sm:text-base font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
                        activeCategory === category
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                        : 'bg-slate-700/80 text-slate-300 hover:bg-slate-600'
                    }`}
                    >
                    {category === 'All' ? 'Все' : category}
                    </button>
                ))}
                </div>
            </div>
            
            {!isFiltering && filteredProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                <ProductCard 
                    key={product.id} 
                    product={product} 
                    onAddToCart={handleAddToCart}
                    style={{ animationDelay: `${index * 50}ms` }}
                />
                ))}
            </div>
            )}

            {!isFiltering && filteredProducts.length === 0 && (
                <div className="text-center py-16 animate-fade-in-up">
                    <NotFoundIcon className="w-20 h-20 mx-auto text-slate-600 mb-4" />
                    <h2 className="text-3xl font-bold text-slate-300">Ничего не найдено</h2>
                    <p className="text-slate-500 mt-2 max-w-md mx-auto">Попробуйте изменить поисковый запрос или выбрать другую категорию.</p>
                </div>
            )}
          </>
        ) : (
            <PersonalAccount onBack={() => setCurrentPage('store')} />
        )}
      </main>

      <Cart 
        isOpen={isCartOpen}
        onClose={toggleCart}
        cartItems={cartItems}
        onRemoveFromCart={handleRemoveFromCart}
        onCheckout={handleCheckout}
        isCheckingOut={isCheckingOut}
      />
    </div>
  );
};

export default App;
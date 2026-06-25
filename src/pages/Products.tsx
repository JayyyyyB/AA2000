import { useState, useEffect } from 'react';
import { ShoppingCart, FileText, CheckCircle, AlertCircle, Package, Wrench, Zap, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductsContext';
import { PRODUCT_CATEGORIES } from '../constants';
import { PageHead } from '../components/ui/PageHead';

const PRODUCT_FILTER_KEY = 'aa2000-products-filter';

const budgetPackages = [
  {
    icon: <Shield className="h-8 w-8 text-aa-cyan" />,
    label: 'Basic Home',
    tag: 'Most Popular',
    tagColor: 'bg-aa-blue text-slate-900',
    price: '₱4,999',
    items: ['2 CCTV Cameras', '1 DVR Recorder', '500GB Storage', 'Mobile App Access'],
    note: 'Ideal for small homes & apartments',
  },
  {
    icon: <Zap className="h-8 w-8 text-orange-500" />,
    label: 'Small Business',
    tag: 'Best Value',
    tagColor: 'bg-orange-500 text-white',
    price: '₱12,999',
    items: ['4 CCTV Cameras', '1 NVR Recorder', '1TB Storage', 'Fire Alarm Sensor', 'Remote Monitoring'],
    note: 'Great for sari-sari stores & small offices',
  },
  {
    icon: <Package className="h-8 w-8 text-aa-blue" />,
    label: 'Complete Security',
    tag: 'All-in-One',
    tagColor: 'bg-aa-navy text-white',
    price: '₱24,999',
    items: ['8 CCTV Cameras', '1 NVR Recorder', '2TB Storage', 'Burglar Alarm', 'Fire Detection', 'Professional Install'],
    note: 'Full protection for homes & businesses',
  },
];

// Simulated stock levels per product ID (in real app, comes from backend)
const getStockLevel = (id: number): 'in_stock' | 'low_stock' | 'out_of_stock' => {
  const mod = id % 5;
  if (mod === 0) return 'out_of_stock';
  if (mod === 1) return 'low_stock';
  return 'in_stock';
};

const StockBadge = ({ productId }: { productId: number }) => {
  const level = getStockLevel(productId);
  if (level === 'in_stock') return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-600">
      <CheckCircle className="h-3 w-3" /> In Stock
    </span>
  );
  if (level === 'low_stock') return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-500">
      <AlertCircle className="h-3 w-3" /> Only a few left!
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-500">
      <AlertCircle className="h-3 w-3" /> Out of Stock
    </span>
  );
};

const PRODUCT_FILTER_KEY_EXPORT = PRODUCT_FILTER_KEY;
export { PRODUCT_FILTER_KEY_EXPORT };

const Products = () => {
  const { products, loading } = useProducts();
  const [filter, setFilter] = useState(() => {
    try {
      return localStorage.getItem(PRODUCT_FILTER_KEY) || 'All';
    } catch {
      return 'All';
    }
  });

  useEffect(() => {
    localStorage.setItem(PRODUCT_FILTER_KEY, filter);
  }, [filter]);
  const { addToCart } = useCart();

  const filteredProducts = filter === 'All'
    ? products
    : products.filter(product => product.category === filter);

  return (
    <article className="bg-white min-h-screen">
      <PageHead
        title="Products"
        description="Browse our security solutions - CCTV cameras, Fire Alarms, and Burglar Alarm systems. Top-tier equipment for your safety."
      />

      {/* ── Budget Packages Banner ── */}
      <section className="bg-gradient-to-br from-aa-navy to-aa-blue-dark py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1.5 bg-aa-blue/20 border border-aa-blue/30 text-aa-cyan text-sm font-semibold rounded-full mb-3 tracking-wide uppercase">
              Affordable Bundles
            </span>
            <h2 className="text-3xl font-bold text-white mb-2">Budget Packages</h2>
            <p className="text-slate-300">Pre-made security bundles that fit every budget. No hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {budgetPackages.map((pkg, i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/15 hover:border-aa-blue/40 transition-all duration-300 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-white/10 rounded-xl">{pkg.icon}</div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${pkg.tagColor}`}>{pkg.tag}</span>
                </div>
                <h3 className="text-white font-bold text-xl mb-1">{pkg.label}</h3>
                <p className="text-2xl font-extrabold text-aa-cyan mb-4">{pkg.price}</p>
                <ul className="space-y-2 mb-5 flex-grow">
                  {pkg.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-slate-200 text-sm">
                      <CheckCircle className="h-4 w-4 text-aa-cyan flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-slate-400 text-xs mb-4">{pkg.note}</p>
                <Link
                  to="/contact"
                  className="w-full py-3 bg-aa-blue text-slate-900 rounded-xl font-bold text-center hover:bg-aa-blue-dark transition-colors block"
                >
                  Get This Package
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-400 text-sm mt-6">
            <Wrench className="inline h-4 w-4 mr-1" />
            Professional installation available — <Link to="/installation-guide" className="text-aa-cyan underline">view our installation guide</Link>
          </p>
        </div>
      </section>

      {/* ── Individual Products ── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">All Security Products</h1>
            <p className="text-slate-600 text-lg">Top-tier equipment for your safety and peace of mind.</p>
          </div>

          {loading && (
            <div className="text-center py-12 text-slate-500">Loading products…</div>
          )}

          <div className="flex justify-center mb-12 space-x-4 flex-wrap gap-y-2">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${filter === category
                  ? 'bg-aa-blue text-slate-900 shadow-lg shadow-aa-blue/30'
                  : 'bg-white-light text-slate-600 hover:text-slate-900 hover:bg-white-light/80'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {!loading && filteredProducts.map((product) => {
              const stockLevel = getStockLevel(product.id);
              return (
                <div
                  key={product.id}
                  className="bg-white-light rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 hover:border-aa-blue/30 transition-all duration-300 flex flex-col"
                >
                  <Link to={`/products/${product.id}`} className="h-48 overflow-hidden relative group block">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ${stockLevel === 'out_of_stock' ? 'grayscale opacity-60' : ''}`}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-slate-900 font-semibold bg-aa-blue px-4 py-2 rounded-full">View Details</span>
                    </div>
                    {stockLevel === 'low_stock' && (
                      <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        Low Stock
                      </div>
                    )}
                    {stockLevel === 'out_of_stock' && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        Out of Stock
                      </div>
                    )}
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-aa-cyan text-xs font-bold uppercase tracking-wider">{product.category}</span>
                      <span className="text-slate-900 font-bold text-lg">PHP {product.price.toLocaleString()}</span>
                    </div>
                    <div className="mb-2">
                      <StockBadge productId={product.id} />
                    </div>
                    <h3 className="text-slate-900 font-bold text-xl mb-2">{product.name}</h3>
                    <p className="text-slate-600 text-sm mb-6 flex-grow">{product.description}</p>

                    <div className="space-y-3 mt-auto">
                      <button
                        onClick={() => stockLevel !== 'out_of_stock' && addToCart(product)}
                        disabled={stockLevel === 'out_of_stock'}
                        className="w-full py-2 bg-aa-blue text-slate-900 rounded-lg font-semibold hover:bg-aa-blue-dark transition-colors flex items-center justify-center space-x-2 shadow-md shadow-aa-blue/10 active:scale-95 transform duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-aa-blue"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span>{stockLevel === 'out_of_stock' ? 'Out of Stock' : 'Add to Cart'}</span>
                      </button>

                      <div className="grid grid-cols-2 gap-3">
                        <Link to="/contact" className="py-2 border border-aa-slate/30 text-slate-600 hover:text-slate-900 hover:border-aa-cyan rounded-lg text-xs font-medium flex items-center justify-center transition-colors text-center">
                          <FileText className="h-3 w-3 mr-1" /> Free Quotation
                        </Link>
                        <Link to="/contact" className="py-2 border border-aa-slate/30 text-slate-600 hover:text-slate-900 hover:border-aa-cyan rounded-lg text-xs font-medium flex items-center justify-center transition-colors text-center">
                          <CheckCircle className="h-3 w-3 mr-1" /> Site Assessment
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
};

export default Products;

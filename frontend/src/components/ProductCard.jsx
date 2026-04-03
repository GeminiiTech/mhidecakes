import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import useCartStore from '../stores/cartStore';

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem);
  const sizes = product.sizes.split(',');
  const flavors = product.flavors.split(',');

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, sizes[0], flavors[0]);
  };

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="relative overflow-hidden aspect-[4/5]">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.is_featured && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-rose text-[11px] font-semibold rounded-full">
              Featured
            </span>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-heading font-semibold text-chocolate text-[15px] mb-1 group-hover:text-rose transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-muted text-sm line-clamp-1 leading-relaxed mb-4">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-heading font-bold text-chocolate">
              ${product.base_price.toFixed(2)}
            </span>
            <button
              onClick={handleQuickAdd}
              className="w-9 h-9 bg-rose/10 text-rose rounded-full flex items-center justify-center hover:bg-rose hover:text-white transition-all duration-300 press-effect"
            >
              <Plus className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

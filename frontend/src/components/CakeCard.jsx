import { Link } from 'react-router-dom';

export default function CakeCard({ cake }) {
  return (
    <Link to={`/cake/${cake.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
        <div className="relative overflow-hidden aspect-[4/5]">
          <img
            src={cake.image_url}
            alt={cake.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {cake.is_featured && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-rose text-[11px] font-semibold rounded-full">
              Featured
            </span>
          )}
        </div>
        <div className="p-5">
          <h3 className="font-heading font-semibold text-chocolate text-[15px] mb-1 group-hover:text-rose transition-colors duration-300">
            {cake.name}
          </h3>
          <p className="text-muted text-sm line-clamp-2 leading-relaxed">
            {cake.description}
          </p>
        </div>
      </div>
    </Link>
  );
}

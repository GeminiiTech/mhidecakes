import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CakeCard({ cake }) {
  return (
    <Link
      to={`/cake/${cake.id}`}
      className="group block bg-white border border-ink/8 rounded-2xl overflow-hidden transition-all duration-400 shadow-[0_4px_14px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-10px_rgba(236,65,128,0.18)]"
    >
      <div className="relative overflow-hidden aspect-square bg-blush">
        <img
          src={cake.image_url}
          alt={cake.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
        />
        {cake.is_featured && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 text-rose text-[10px] font-semibold tracking-[0.18em] uppercase rounded-full anim-wobble origin-center">
            ★ Featured
          </span>
        )}
      </div>
      <div className="p-5 text-center">
        <h3 className="font-display text-lg font-medium text-ink mb-1.5">{cake.name}</h3>
        <p className="text-xs text-muted line-clamp-2 leading-relaxed mb-3">{cake.description}</p>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase text-rose border-b border-rose pb-0.5 group-hover:text-rose-hot group-hover:border-rose-hot transition-colors">
          View details
          <ArrowRight className="w-3 h-3" strokeWidth={2} />
        </span>
      </div>
    </Link>
  );
}

import { Star } from 'lucide-react';

export default function ReviewCard({ review }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-rose-50 flex items-center justify-center text-rose font-heading font-bold text-sm">
            {review.user_name.charAt(0)}
          </div>
          <div>
            <p className="font-heading font-semibold text-chocolate text-sm">{review.user_name}</p>
            <p className="text-[11px] text-muted">{new Date(review.created_at).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star key={star} className={`w-3 h-3 ${star <= review.rating ? 'text-gold fill-gold' : 'text-chocolate/10'}`} />
          ))}
        </div>
      </div>
      <p className="text-sm text-muted leading-relaxed">{review.comment}</p>
    </div>
  );
}

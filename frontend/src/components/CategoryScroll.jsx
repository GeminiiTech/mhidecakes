import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';
import { BirthdayIcon, WeddingIcon, AnniversaryIcon, CupcakeIcon, CustomIcon, WomensDayIcon } from './CategoryIcons';

const CATEGORIES = [
  { id: 1, name: "Women's Day", Icon: WomensDayIcon },
  { id: 2, name: 'Birthday',    Icon: BirthdayIcon    },
  { id: 3, name: 'Wedding',     Icon: WeddingIcon     },
  { id: 4, name: 'Anniversary', Icon: AnniversaryIcon },
  { id: 5, name: 'Cupcakes',    Icon: CupcakeIcon     },
  { id: 6, name: 'Custom',      Icon: CustomIcon      },
];

export default function CategoryScroll() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto">
      <FadeIn>
        <div className="text-center mb-12">
          <p className="eyebrow mb-2">Discover our</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
            Cake Collection
          </h2>
        </div>
      </FadeIn>

      <FadeIn>
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/cakes?category=${cat.id}`}
              className="group flex flex-col items-center gap-3"
            >
              <span className="relative flex items-center justify-center w-[88px] h-[88px]">
                <span className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-rose/60 anim-spin-slow group-hover:border-rose" aria-hidden="true" />
                <span className="relative w-[72px] h-[72px] rounded-full border-[1.5px] border-rose bg-white flex items-center justify-center text-rose transition-all duration-300 group-hover:bg-rose group-hover:text-white group-hover:-translate-y-1 group-hover:shadow-[0_12px_24px_-8px_rgba(236,65,128,0.45)]">
                  <cat.Icon className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
                </span>
              </span>
              <span className="text-xs sm:text-sm font-medium text-ink">{cat.name}</span>
            </Link>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

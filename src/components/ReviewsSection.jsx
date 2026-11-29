import { cardHover, container, sectionPad } from "@/lib/ui";
import Stars from "@/components/Stars";
import ReviewModal from "@/components/ReviewModal";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function ReviewsSection({ reviews }) {
  return (
    <section className={`${sectionPad} bg-gradient-to-b from-alabaster via-white to-alabaster`}>
      <div className={container}>
        <SectionTitle
          eyebrow="Reviews"
          title="What Our Customers Say"
          text="Honest feedback from homeowners we've worked with."
        />

        {reviews.length > 0 ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal key={r.id} delay={(i % 3) * 90}>
                <figure className={`${cardHover} relative flex h-full flex-col overflow-hidden p-6`}>
                  <span aria-hidden="true" className="pointer-events-none absolute -right-1 -top-4 select-none bg-gradient-to-b from-harvest/40 to-transparent bg-clip-text text-8xl font-extrabold leading-none text-transparent">&rdquo;</span>
                  <Stars rating={r.rating} />
                  <blockquote className="mt-3 flex-1 text-slate-700">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-4 border-t border-slate-200 pt-3 text-sm">
                    <span className="font-bold text-pine">{r.name}</span>
                    <span className="text-slate-600"> • {r.city}</span>
                    <span className="block text-slate-600">{r.service}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-10 text-center text-slate-600">No reviews yet — be the first to share your experience!</p>
        )}

        <div className="mt-10 text-center"><ReviewModal /></div>
      </div>
    </section>
  );
}

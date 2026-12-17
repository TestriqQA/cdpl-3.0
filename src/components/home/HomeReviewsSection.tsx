import ReviewsMarquee from '@/components/sections/ReviewMarque';

/**
 * HomeReviewsSection - scrolling learner reviews.
 *
 * Homepage header (dark heading with an orange key word) above
 * the site's shared ReviewsMarquee, which loads verified Google reviews from
 * /api/reviews and scrolls them in two opposite rows (paused on hover, still
 * under reduced motion). Same component as the Contact and course pages, so
 * reviews look the same everywhere.
 */
export default function HomeReviewsSection() {
  return (
    <section className="py-14 lg:pb-10 lg:pt-20" aria-labelledby="home-reviews-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="home-reviews-heading" className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            What Our <span className="text-brand">Learners</span> Say
          </h2>
        </div>
      </div>

      {/* Full width so the rows scroll edge to edge */}
      <div className="mt-6 [&>section]:bg-transparent">
        <ReviewsMarquee />
      </div>
    </section>
  );
}

"use client";

export default function NewsCard({
  news,
  onClick,
  href,
  isActive = true
}) {

  const Card = href ? "a" : "div";

  function handleClick(event) {

    if (!onClick) return;

    if (href) {

      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      event.preventDefault();
    }

    onClick(news);
  }

  return (

    <Card
      href={href}
      onClick={handleClick}
      className="group block cursor-pointer rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
    >

      <div className="relative w-full aspect-4/3 bg-[#1a1a1a]">

        {isActive && (
          <>
            {/* Mobile image */}

            <img
              src={news.thumbnailMbl || news.thumbnail}
              alt={news.title}
              className="w-full h-full object-cover object-top md:hidden"
            />

            {/* Desktop image */}

            <img
              src={news.thumbnail}
              alt={news.title}
              className="w-full h-full object-cover object-top hidden md:block"
            />
          </>
        )}

        {/* Gradient overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* Text */}

        <div className="absolute bottom-0 left-0 right-0 px-6 py-5">

          {news.date && (
            <span className="text-gray-400 text-xs uppercase tracking-widest mb-2 block">
              {news.date}
            </span>
          )}

          <h3 className="text-[#d1d5db] text-[16px] lg:text-[19px] font-semibold leading-normal line-clamp-3">

            {news.title}

          </h3>

        </div>

      </div>

    </Card>

  );
}
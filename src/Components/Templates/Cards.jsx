
import React from 'react';
import { Link } from 'react-router-dom';

const Cards = ({ data, title, showRating = true }) => {
   console.log(data)
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 w-full px-[5%] bg-[#1F1E24]">
      {data.map((c, i) => {
        const imageUrl = c.poster_path || c.profile_path
          ? `https://image.tmdb.org/t/p/w500${c.poster_path || c.profile_path}`
          : 'https://via.placeholder.com/500x750?text=No+Image';

        const ratingExists = typeof c.vote_average === 'number';

        return (
          <Link 
            key={`${c.id || 'noid'}-${i}`}
            to={`/${data.media_type || title}/details/${c.id}`}
            className="hover:scale-105 transition-transform duration-300 relative" // <-- relative parent
          >
            <img
              src={imageUrl}
              alt={c.name || c.title || 'Untitled'}
              className="rounded-lg shadow-lg h-[40vh] w-full object-cover"
            />

            <h1 className="text-lg text-zinc-300 mt-2 font-semibold truncate">
              {c.name || c.title || c.original_name || c.original_title}
            </h1>

            {showRating && ratingExists && (
              <div className="absolute top-2 right-2 rounded-full font-semibold text-sm bg-yellow-600 text-white w-[4vh] h-[4vh] flex justify-center items-center">
                {(c.vote_average * 10).toFixed()}<sup>%</sup>
              </div>
            )}
          </Link>
        );
      })}
    </div>
  );
};

export default Cards;


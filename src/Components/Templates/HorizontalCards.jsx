
import React from 'react';
import { Link } from 'react-router-dom';

const HorizontalCards = ({ data }) => {
  return (
    <div className='w-[100%] flex  overflow-y-hidden mb-5 p-5'>
        {data.map((d, i) => (
          <Link
           to={`/${d.media_type}/details/${d.id}`} key={i} className='min-w-[15%]   bg-zic-900 mr-5 mb-5'>
            <img
              className='w-full h-[45%] object-cover rounded'
              src={
                d.poster_path || d.profile_path
                  ? `https://image.tmdb.org/t/p/w92${d.poster_path || d.profile_path}`
                  : 'https://via.placeholder.com/92x138'
              }
              alt={d.title || d.name}
            />
            <div className='text-white p-3 h-[45%]'>
                <h1 className=' mt-3 text-xl font-semibold '>
              {d.name || d.title || d.original_name || d.original_title}
            </h1>
            <p className=' mt-3 mb-3 '>
              {d.overview ? `${d.overview.slice(0, 50)}...` : 'No description available.'}
              <span className='text-zinc-500'> more</span>
            </p>
            </div>
          
          </Link>
        ))}
      </div>
   
  );
};

export default HorizontalCards;

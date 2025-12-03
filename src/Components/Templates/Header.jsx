
import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ data }) => {
  if (!data) {
    return null; // Data load hone tak kuch render mat karo
  }

  const imageUrl =
    data.poster_path || data.profile_path
      ? `https://image.tmdb.org/t/p/w500${data.poster_path || data.profile_path}`
      : 'https://via.placeholder.com/500x750';

  return (
    <div
      style={{
        background: `linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.7), rgba(0,0,0,.9)), url(${imageUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      className="w-full h-[70vh] flex flex-col justify-end items-start p-[10%]"
    >
      <h1 className=" w-[70%] text-5xl font-black text-white">
        {data.name || data.title || data.original_name || data.original_title}
      </h1>

      <p className=" w-[70%] mt-3 mb-3 text-white">
        {data.overview ? `${data.overview.slice(0, 200)}...` : 'No description available.'}
        <Link to={`/${data.media_type}/details/${data.id}`}
        className="text-blue-400"> more</Link>
      </p>

      <p className=" text-white">
        <i className="text-yellow-500 ri-megaphone-fill"></i>{" "}
        {data.release_date || data.first_air_date || "N/A"}
        <i className="ml-5 text-yellow-500 ri-vidicon-fill"></i>{" "}
        {data.media_type ? data.media_type.toUpperCase() : ""}
      </p>

      <Link
        to="/trailer"
        className="mt-5 bg-[#6556CD] p-4 rounded text-white font-semibold"
      >
        Watch Trailer
      </Link>
    </div>
  );
};

export default Header;


import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from '../../Utils/axios';


const Topnav = () => {
  const [query, setQuery] = useState("");
  const [searches, setSearches] = useState([]);

  const getSearches = async () => {
    try {
      const { data } = await axios.get(`search/multi?query=${query}`);
      setSearches(data.results || []);
    } catch (error) {
      console.log("ERROR", error);
    }
  };

  useEffect(() => {
    if (query.trim().length > 0) {
      getSearches();
    } else {
      setSearches([]);
    }
  }, [query]);

  return (
    <div className='w-[80%] h-[10vh] mx-auto relative flex  items-center ml-[15%]'>
      <i className="text-zinc-400 text-3xl ri-search-line"></i>

      <input 
        onChange={(e) => setQuery(e.target.value)} 
        value={query}
        className='text-zinc-200 w-[80%] mx-10 p-5 text-xl outline-none border-none bg-transparent' 
        type="text" 
        placeholder='search anything' 
      />

      {query.length > 0 && (
        <i 
          onClick={() => setQuery("")}  
          className="text-zinc-400 text-3xl ri-close-line cursor-pointer"
        ></i>
      )}

      {searches.length > 0 && (
        <div className='z-[100] absolute w-[80%] h-[50vh] bg-zinc-200 top-[100%] left-[5%] overflow-auto'>
          {searches.map((s, i) => (
            <Link to = {`/${s.media_type}/details/${s.id}`}
              key={i} 
              
              className="hover:text-black hover:bg-zinc-300 duration-300 font-semibold text-zinc-600 w-full p-5 flex items-center border-b-2 border-zinc-100"
            >
              <img 
                src={s.poster_path || s.profile_path 
                  ? `https://image.tmdb.org/t/p/w92${s.poster_path || s.profile_path}` 
                  : 'https://via.placeholder.com/92x138'} 
                alt={s.title || s.name} 
                className="w-[50px] h-[70px] object-cover mr-4"
              />
              <span>{s.title || s.name}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Topnav;

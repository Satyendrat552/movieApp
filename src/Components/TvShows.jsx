import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../Utils/axios';
import Cards from './Templates/Cards';
import Loading from './Loading';
import InfiniteScroll from 'react-infinite-scroll-component';
import Topnav from './Templates/Topnav';
import Dropdown from './Templates/Dropdown';

const TvShows = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("airing_today");
  const [tvShows, setTvShows] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  // Update page title on category change
  useEffect(() => {
    document.title = `Nscb | TV Shows - ${category.replace("_", " ").toUpperCase()}`;
  }, [category]);

  const getTv = async () => {
    try {
      const { data } = await axios.get(`/tv/${category}?page=${page}`);
      if (data.results.length > 0) {
        setTvShows((prev) => [...prev, ...data.results]);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("ERROR fetching TV shows:", error);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  // Reset list when category changes
  useEffect(() => {
    setTvShows([]);
    setPage(1);
    setHasMore(true);
    setLoading(true);
  }, [category]);

  // Fetch data whenever category or page changes
  useEffect(() => {
    getTv();
  }, [category, page]);

  if (loading && tvShows.length === 0) return <Loading />;

  return (
    <div className="w-screen h-screen p-4">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-zinc-400 flex items-center gap-2">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line cursor-pointer"
          ></i>
          TV Shows ({category})
        </h1>
        <div className="flex items-center gap-4 w-[80%]">
          <Topnav />
          <Dropdown
            title="Category"
            options={["airing_today", "on_the_air", "popular", "top_rated"]}
            func={(e) => setCategory(e.target.value)}
          />
        </div>
      </div>

      {/* Infinite Scroll List */}
      <InfiniteScroll
        dataLength={tvShows.length}
        next={() => setPage((prev) => prev + 1)}
        hasMore={hasMore}
        loader={<h1 className="text-white">Loading...</h1>}
      >
        <Cards data={tvShows} title="tv" />
      </InfiniteScroll>
    </div>
  );
};

export default TvShows;

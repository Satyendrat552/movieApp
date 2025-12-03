import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../Utils/axios';
import Cards from './Templates/Cards';
import Loading from './Loading';
import InfiniteScroll from 'react-infinite-scroll-component';
import Topnav from './Templates/Topnav';
import Dropdown from './Templates/Dropdown';

const Popular = () => {
  const navigate = useNavigate();
  const [Category, setCategory] = useState("movie");
  const [popular, setPopular] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
   document.title = " Nscb | Popular " + Category.toUpperCase();

  const getPopular = async () => {
    try {
      const { data } = await axios.get(`${Category}/popular?page=${page}`);
      if (data.results.length > 0) {
        setPopular((prev) => [...prev, ...data.results]);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("ERROR", error);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  // Reset when category changes
  useEffect(() => {
    setPopular([]);
    setPage(1);
    setHasMore(true);
    setLoading(true);
  }, [Category]);

  // Fetch when page changes
  useEffect(() => {
    getPopular();
  }, [Category, page]);

  if (loading && popular.length === 0) return <Loading />;

  return (
    <div className="w-screen h-screen">
      <div className="w-full flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line cursor-pointer"
          ></i>{" "}
          Popular
        </h1>
        <div className="flex justify-between items-center w-[80%]">
          <Topnav />
          <Dropdown
            title="Category"
            options={["movie", "tv"]}
            func={(e) => setCategory(e.target.value)}
          />
          
        </div>

      </div>

      <InfiniteScroll
        dataLength={popular.length}
        next={() => setPage((prev) => prev + 1)}
        hasMore={hasMore}
        loader={<h1 className="text-white">Loading...</h1>}
      >
        <Cards data={popular} title={Category} />
      </InfiniteScroll>
    </div>
  );
};

export default Popular;

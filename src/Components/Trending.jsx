

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Topnav from './Templates/Topnav';
import Dropdown from './Templates/Dropdown';
import axios from '../Utils/axios';
import Cards from './Templates/Cards';
import Loading from './Loading';
import InfiniteScroll from 'react-infinite-scroll-component';

const Trending = () => {
  const navigate = useNavigate();
  const [Category, setCategory] = useState("all");
  const [duration, setDuration] = useState("day");
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, sethasMore] = useState(true);
  document.title = " Nscb | trending " + Category.toUpperCase();

  const getTrending = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/trending/${Category}/${duration}?page=${page}`);
      if(data.results.length>0){
        setTrending((prevState) => [...prevState, ...data.results]);
        setPage(page+1);
      }else{
        sethasMore(false);
      }
    } catch (error) {
      console.error("ERROR", error);
    } finally {
      setLoading(false);
    }
  };
  const refreshHandler = async () =>{
    if(trending.length===0)
    {
      getTrending();
    }else{
      setPage(1);
      setTrending([]);
       getTrending();
    }
  }

  useEffect(() => {
    refreshHandler();
    setPage(1);
  }, [Category, duration]);

  useEffect(() => {
    getTrending();
  }, [Category, duration, page]);

  if (loading && trending.length === 0) return <Loading />;

  return trending.length > 0 ? (
    <div className="w-screen h-screen">
      <div className="px-[5%] w-full flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-zinc-400">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line cursor-pointer"
          ></i>{" "}
          Trending
        </h1>
        <div className="flex items-center w-[80%]">
          <Topnav />
          <Dropdown
            title="Category"
            options={["movie", "tv", "all"]}
            func={(e) => setCategory(e.target.value)}
          />
          <div className="w-[2%]"></div>
          <Dropdown
            title="Duration"
            options={["week", "day"]}
            func={(e) => setDuration(e.target.value)}
          />
        </div>
      </div>

      <InfiniteScroll
        dataLength={trending.length}
        next={() => setPage((prev) => prev + 1)}
        hasMore={hasMore}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={trending} title={Category} />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
};

export default Trending;


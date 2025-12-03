import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../Utils/axios';
import Cards from './Templates/Cards';
import Loading from './Loading';
import InfiniteScroll from 'react-infinite-scroll-component';
import Topnav from './Templates/Topnav';
import Dropdown from './Templates/Dropdown';

const People = () => {
  const navigate = useNavigate();
  const [category, setCategory] = useState("popular");
  const [person, setPerson] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);

  // Update page title on category change
  useEffect(() => {
    document.title = `Nscb | People - ${category.replace("_", " ").toUpperCase()}`;
  }, [category]);

  const getPerson = async () => {
    try {
      const { data } = await axios.get(`/person/${category}?page=${page}`);
      if (data.results.length > 0) {
        setPerson((prev) => [...prev, ...data.results]);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("ERROR fetching people:", error);
      setHasMore(false);
    } finally {
      setLoading(false);
    }
  };

  // Reset list when category changes
  useEffect(() => {
    setPerson([]);
    setPage(1);
    setHasMore(true);
    setLoading(true);
  }, [category]);

  // Fetch data whenever category or page changes
  useEffect(() => {
    getPerson();
  }, [category, page]);

  if (loading && person.length === 0) return <Loading />;

  return (
    <div className="w-screen p-4">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold text-zinc-400 flex items-center gap-2">
          <i
            onClick={() => navigate(-1)}
            className="hover:text-[#6556CD] ri-arrow-left-line cursor-pointer"
          ></i>
          People ({category})
        </h1>
        <div className="flex items-center gap-4 w-[80%]">
          <Topnav />
          <Dropdown
            title="Category"
            options={["popular"]} // person API ke liye bas yeh option valid hai
            func={(e) => setCategory(e.target.value)}
          />
        </div>
      </div>

      {/* Infinite Scroll List */}
      <InfiniteScroll
        dataLength={person.length}
        next={() => setPage((prev) => prev + 1)}
        hasMore={hasMore}
        loader={<h1 className="text-white">Loading...</h1>}
      >
        <Cards data={person} title="person"/>
      </InfiniteScroll>
    </div>
  );
};

export default People;

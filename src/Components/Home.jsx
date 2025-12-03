import React, { useEffect, useState } from 'react'
import Sidenav from './Templates/Sidenav'
import Topnav from './Templates/Topnav'
import axios from "../Utils/axios"
import Header from './Templates/Header'
import Dropdown from './Templates/Dropdown'
import HorizontalCards from './Templates/HorizontalCards'
import Loading from './Loading'
const Home = () => {
  document.title = "ncsd||Homepage"
  const [wallpaper, setWallpaper] = useState(null);
  const [trending, setTrending] = useState(null);
  const[category,setCategory] = useState("all");

  const getHeaderWallpaper = async () => {
    try {
      const { data } = await axios.get(`/trending/all/day`);
     let randomdata = data.results[Math.floor(Math.random() * data.results.length)];
      setWallpaper(randomdata);
    } catch (error) {
      console.log("ERROR", error);
    }
  };
   const getTrending = async () => {
    try {
      const { data } = await axios.get(`/trending/${category}/day`);
   
      setTrending(data.results);
    } catch (error) {
      console.log("ERROR", error);
    }
  };


  useEffect(()=>{
    getTrending();
    !wallpaper && getHeaderWallpaper();
    
  },[category])
  console.log(trending)
  return wallpaper && trending ? (
    <>
    <Sidenav/>
<div className='w-[80%] h-full overflow-auto overflow-x-hidden '>
  <Topnav/>
  <Header data = {wallpaper} />
   <div className=' flex justify-between p-5'>
        <h1 className=' text-3xl font-semibold text-zinc-400'>Trending</h1>
        <Dropdown title="Filter" 
        options={["tv", "movie", "all"]}
        func = {(e)=>setCategory(e.target.value)}/>
      </div>
  <HorizontalCards data = {trending}/>
</div>
    </>
  ):
  (
 <Loading/>
  )
}

export default Home
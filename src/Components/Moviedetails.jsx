
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { asyncloadmovie, removemovie } from "../Store/actions/MovieActions";
import Loading from "./Loading";

const Moviedetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { info } = useSelector((state) => state.movie);
  
 
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncloadmovie(id));
    return () => {
      dispatch(removemovie()); // ✅ function call
    };
  }, [dispatch, id]);
  const imageUrl =
    info?.backdrop_path
      ? `https://image.tmdb.org/t/p/original${info.backdrop_path}`
      : info?.poster_path
        ? `https://image.tmdb.org/t/p/original${info.poster_path}`
        : "https://placehold.co/1280x720?text=No+Image";







  return info ? (
    <div
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.4), rgba(0,0,0,.7), rgba(0,0,0,.9)), url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="w-screen h-screen px-[10%]"
    >
      {/* part:1 navigation */}
      <nav className="h-[10vh] w-full text-zinc-100 flex items-center gap-10 text-xl">
        <Link
          onClick={() => navigate(-1)}
          className="hover:text-[#6556CD] ri-arrow-left-line text-2xl"
        />
        <a target="_blank" href={info.details.homepage}>
          <i className="ri-external-link-line text-2xl"></i>
        </a>
        <a target="_blank" href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}>
          <i className="ri-earth-fill text-2xl"></i>
        </a>
        <a target="_blank" href={`https://www.imdb.com/title/${info.externalid.imdb_id}`} className="uppercase font-semibold">
          IMDB
        </a>
      </nav>

      
      {/* part:2 poster and details */}
      <div className="w-full flex ">
        <img
            className="shadow-[8px_17px_38px_2px_rgba(0,0,0,.5)] h-[40vh] object-cover"
            src={
              info.poster_path || info.profile_path
                ? `https://image.tmdb.org/t/p/w500${info.poster_path || info.profile_path}`
                : "https://via.placeholder.com/500x750"
            }
            alt={info.title || info.name}
          />
          {/* <div className="content ml-[5%]">
            <h1 className="text-5xl font-black text-white">
              {info.detail.name || info.detail.title || info.detail.original_name || info.detail.original_title}
              <small className="text-2xl font-bold text-zinc-200">{info.detail.release_date.split("-")[0]}</small>
              </h1>
       </div> */}
       <div className="content ml-[5%]">
  {info?.details ? (
    <>
      <h1 className="text-5xl font-black text-white">
        {info.details.name || info.details.title || info.details.original_name || info.details.original_title}
        {info.details.release_date && (
          <small className="text-2xl font-bold text-zinc-200">
            {info.details.release_date.split("-")[0]}
          </small>
        )}
      </h1>
   <div className="mt-3 mb-10 flex text-white text-zinc-100 items-center gap-x-5">
  {info?.details?.vote_average !== undefined && (
    <>
      <span className="rounded-full font-semibold text-sm bg-yellow-600 text-white w-[4vh] h-[4vh] flex justify-center items-center">
        {(info.details.vote_average * 10).toFixed()}
        <sup>%</sup>
      </span>
      <h1 className="w-[60px] font-semibold text-2xl leading-6">User Score</h1>
      <h1 className="text-white">{info.details.release_date}</h1>
      <h1>{info.details.genres.map(g=>g.name).join(",")}</h1>
      <h1>{info.details.runtime}min</h1>
    </>
  )}
</div>

     <h1 className="text-xl font-semibold italic text-zinc-200">{info.details.tagline}</h1>
      <h1 className="text-2xl mb-3 mt-5 text-white">Overview</h1>
      <p className="text-white">{info.details.overview}</p>

    </>
  ) : (
    <Loading />
  )}
</div>









       
      </div>
        {/* part:3 Available on platform */}
          <div className="w-[80%] flex flex-col gap-y-5 mt-10">
            {info.watchProviders && info.watchProviders.flatrate && (
  <div className="flex gap-x-10 items-center text-white">
    <h1>Available on Platforms</h1>
    {info.watchProviders.flatrate.map((w) => (
      <img
      title={w.provider_name}
        key={w.provider_id}
        className="w-[5vh] object-cover rounded-md"
        src={`https://image.tmdb.org/t/p/original${w.logo_path}`}
        alt=""
      />
    ))}
  </div>
            )}


  {info.watchProviders && info.watchProviders.rent && (
  <div className="flex gap-x-10 items-center text-white">
    <h1>Available on Rent</h1>
    {info.watchProviders.rent.map((w) => (
      <img
      title={w.provider_name}
        key={w.provider_id}
        className="w-[5vh] object-cover rounded-md"
        src={`https://image.tmdb.org/t/p/original${w.logo_path}`}
        alt=""
      />
    ))}
  </div>
  )}

  {info.watchProviders && info.watchProviders.buy && (
  <div className="flex gap-x-10 items-center text-white">
    <h1>Available on buy</h1>
    {info.watchProviders.buy.map((w) => (
      <img
      title={w.provider_name}
        key={w.provider_id}
        className="w-[5vh] object-cover rounded-md"
        src={`https://image.tmdb.org/t/p/original${w.logo_path}`}
        alt=""
      />
    ))}
  </div>
  )}

            
          </div>
          </div>
  
  ) : (
    <Loading />
  );
};

export default Moviedetails;

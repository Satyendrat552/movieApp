// export {removemovie} from "../reducers/movieSlice";
// import axios from "../../Utils/axios";
// import { loadmovie } from "../reducers/movieSlice";

// export const asyncloadmovie = (id)=> async(dispacth,getState)=>{
//   try {
//     const detail = await axios.get(`/movie/${id}`);
//     const  externalid= await axios.get(`/movie/${id}/external_ids`);
//     const recommendations = await axios.get(`/movie/${id}/recommendations`);
//     const similar = await axios.get(`/movie/${id}/similar`);
//     const videos = await axios.get(`/movie/${id}/videos`);
//     const watchProviders = await axios.get(`/movie/${id}/watch/providers`);
//     let theultimatedetails = {
//       details:detail.data,
//       externalid:externalid.data,
//       recommendations:recommendations.data.results,
//       similar:similar.data.results,
//       videos:videos.data.results.find(m => m.type === "trailer"),
//       watchProviders:watchProviders.data.results.IN,
//     }
//     dispacth(loadmovie(theultimatedetails))
//     console.log(theultimatedetails);
//   } catch (error) {
//     console.log("error",error);
//   }
// }
// MovieActions.jsx
import axios from "../../Utils/axios"; // ensure tumhara axios configured hai baseURL ke sath
import { loadmovie } from "../reducers/movieSlice";
export { removemovie } from "../reducers/movieSlice";

// Async action to load movie details
export const asyncloadmovie = (id) => async (dispatch) => {
  try {
    // 1️⃣ Movie details
    const detail = await axios.get(`/movie/${id}`);
    
    // 2️⃣ External IDs
    const externalid = await axios.get(`/movie/${id}/external_ids`);
    
    // 3️⃣ Recommendations
    const recommendations = await axios.get(`/movie/${id}/recommendations`);
    
    // 4️⃣ Similar movies
    const similar = await axios.get(`/movie/${id}/similar`);
    // 4️⃣ translations
   const translations = await axios.get(`/movie/${id}/translations`);

    
    // 5️⃣ Videos (like trailers)
    const videos = await axios.get(`/movie/${id}/videos`);
    
    // 6️⃣ Watch providers (India)
    const watchProviders = await axios.get(`/movie/${id}/watch/providers`);
    
    // ✅ Extract all necessary info
    const theultimatedetails = {
      details: detail.data, // full details object
      backdrop_path: detail.data.backdrop_path, // direct path
      poster_path: detail.data.poster_path,     // direct path
      externalid: externalid.data,
      recommendations: recommendations.data.results,
      similar: similar.data.results,
  translations: translations?.data?.results?.map((t) => t.name) || [],

      videos: videos.data.results.find((m) => m.type.toLowerCase() === "trailer"),
      watchProviders: watchProviders.data.results?.IN || null,
    };
    
    // Dispatch to Redux
    dispatch(loadmovie(theultimatedetails));
    console.log("Movie loaded:", theultimatedetails);
    
  } catch (error) {
    console.error("Error loading movie:", error);
  }
};

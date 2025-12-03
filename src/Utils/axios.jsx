import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YzA4YzQxOWNiMDczMDQyZWU5OTIyODkyMGI3ODE0MSIsIm5iZiI6MTc1NDExODU2Ny44NjQsInN1YiI6IjY4OGRiOWE3ODk5ZjQwZWZkZjdjZWUyMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.azfzrmsbxKC6_3QjR75i8nx8LTWFnJD-bVIt97QjNLI'
  }
   
});

export default instance;


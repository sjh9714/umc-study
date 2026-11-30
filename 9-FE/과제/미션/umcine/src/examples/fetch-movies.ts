import { getMoviesWithFetch } from "../api/movies/get-movies-with-fetch";

// 4.2: main.tsx에 임시로 import하고 Network 패널에서 요청을 확인한다.
getMoviesWithFetch(1)
  .then((response) => console.log(response.results))
  .catch((error) => console.error(error));

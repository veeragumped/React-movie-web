const apiKey = import.meta.env.VITE_API_KEY;
const apiURL = import.meta.env.VITE_API_URL;

export const getPopular = async () => {
  const response = await fetch(`${apiURL}/movie/popular?api_key=${apiKey}`);
  const data = await response.json();
  return data.results;
};

export const searchMovie = async (q) => {
  const response = await fetch(
    `${apiURL}/search/movie?api_key=${apiKey}&query=${encodeURIComponent(q)}`,
  );
  const data = await response.json();
  return data.results;
};

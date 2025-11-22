export function fetchModel(url) {
  return fetch("http://localhost:8081" + url)
    .then((response) => response.json())
    .catch((err) => {
      console.error("FetchModel Error:", err);
      throw err;
    });
}

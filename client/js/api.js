import { BASEURL } from './config.js';

// --------------------
// GET GENERAL NEWS
// --------------------
export const getAPIData = async () => {
  try {
    const res = await fetch(`${BASEURL}/general`);

    const data = await res.json();

    if (data.status !== "ok") {
      console.error("API Error:", data.message);
      return { articles: [] };
    }

    return data;
  } catch (err) {
    console.error("getAPIData error:", err);
    return { articles: [] };
  }
};

// --------------------
// GET CATEGORY NEWS
// --------------------
export const getAPICategories = async (category) => {
  try {
    const res = await fetch(`${BASEURL}/category/${category}`);

    const data = await res.json();

    if (data.status !== "ok") {
      console.error("API Error:", data.message);
      return { articles: [] };
    }

    return data;
  } catch (err) {
    console.error("getAPICategories error:", err);
    return { articles: [] };
  }
};

// --------------------
// SEARCH NEWS
// --------------------
export const searchNewsAPI = async (keyword) => {
  try {
    const res = await fetch(`${BASEURL}/search?q=${encodeURIComponent(keyword)}`);

    const data = await res.json();

    if (data.status !== "ok") {
      console.error("API Error:", data.message);
      return { articles: [] };
    }

    return data;
  } catch (err) {
    console.error("searchNewsAPI error:", err);
    return { articles: [] };
  }
};
import { categories } from './utils.js';
import { getAPIData, getAPICategories, searchNewsAPI } from './api.js';

// --- 1. DOM Elements ---
const navLink = document.getElementById('nav-links');
const newsWrapper = document.getElementById('NewsWrapper');
const toggleMenu = document.querySelector('.menu-toggle');
const btnSearch = document.getElementById('btnSearch');
const txtSearch = document.getElementById('txtSearch');

// --- 2. The Render Function ---
function RenderNews(newsData) {
    newsWrapper.innerHTML = '';
    
    if (!newsData || newsData.length === 0) {
        newsWrapper.innerHTML = '<p class="error">No articles found.</p>';
        return;
    }

    newsData.forEach(news => {
        const imageUrl = news.urlToImage || 'https://picsum.photos/seed/picsum/536/354'; // Prevent error if urlImage not load
        const card = `
            <div class="news-container" onclick="window.open('${news.url}', '_blank')">
                <div class="news-leading">
                    <img src='${imageUrl}' alt='news image'>
                </div>
                <div class="news-description">
                    <span class="news-date"> ${new Date(news.publishedAt).toLocaleDateString()} </span>
                    <article> ${news.title ?? ''} </article>
                    <p> ${news.description ?? ''} </p>
                </div>
            </div>
        `;
        newsWrapper.insertAdjacentHTML('beforeend', card); // Insert card to news-wrapper in HTML
    });
}

// --- 3. News Loading & Search Logic ---
export async function loadNews() {
    try {
        for (let i = 0; i < 3; i++) {
            newsWrapper.insertAdjacentHTML("beforeend", `
                <div class="news-container">
                    <div class="news-leading">
                        <div class="loading-image"></div>
                    </div>
                    <div class="news-description">
                        <span class="loading-date"></span>
                        <article class="loading-title"></article>
                        <p class="loading-description"></p>
                    </div>
                </div>
            `);
        }
        const data = await getAPIData();
        RenderNews(data.articles); 
    } catch (error) {
        newsWrapper.innerHTML = '<p class="error">Failed to load news.</p>';
        console.error(error);
    }
}

async function handleSearch() {
    const keyword = txtSearch.value.trim();
    if (keyword === '') {
        loadNews();
        return;
    }
    try {
        newsWrapper.innerHTML = `<p class="status">Searching for "${keyword}"...</p>`;
        const data = await searchNewsAPI(keyword);
        RenderNews(data.articles);
    } catch (error) {
        console.error("Search error:", error);
    }
}

// --- 4. Navigation & UI Logic ---
function NavigationBar() {
  navLink.innerHTML = categories.map(category => `
    <li>
      <a href="#/${category}" data-category="${category}">
        ${category.toUpperCase()}
      </a>
    </li>
  `).join('');
}

function initMain() {
    NavigationBar();

    // Check the URL for a hash (e.g., #/sports)
    const currentHash = window.location.hash; // Result: "#/sports"
    if (currentHash) {
        const category = currentHash.replace('#/', '');
        // Fetch and load that specific category immediately
        getAPICategories(category).then(data => RenderNews(data.articles));
    } else {
        loadNews(); // Otherwise load general news
    }
    
    loadNews();

    // Category Click Listener
    navLink.addEventListener('click', async (e) => {
        if (e.target.dataset.category) {
            e.preventDefault();
            const category = e.target.dataset.category;

            // Change from '/category' to '#/category'
            window.history.pushState({ category }, '', `#/${category}`);
            
            newsWrapper.innerHTML = `<p class="status">Loading ${category}...</p>`;
            const data = await getAPICategories(category);
            RenderNews(data.articles);
        }
    });

    // Browser History Listener
    window.addEventListener('popstate', async (e) => {
        if (e.state && e.state.category) {
            const data = await getAPICategories(e.state.category);
            RenderNews(data.articles);
        } else {
            loadNews();
        }
    });

    // Mobile Menu Toggle
    toggleMenu.addEventListener('click', () => {
        navLink.classList.toggle('active');
        const icon = toggleMenu.querySelector('i');
        if (icon) {
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        }
    });

    // Search Listeners
    btnSearch.addEventListener('click', handleSearch);
    txtSearch.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
}

// Start Application
initMain();
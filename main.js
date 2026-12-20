document.addEventListener('DOMContentLoaded', function () {
  const container = document.getElementById('articles');
  if (!container) return;

  // Reverse only top-level entries; folders already list their posts newest first.
  container.append(...Array.from(container.children).reverse());

  const searchInput = document.querySelector('#search-input');
  const articles = container.querySelectorAll('.post-container');
  const folders = container.querySelectorAll('.article-folder');
  const openBeforeSearch = new Map();

  searchInput.addEventListener('input', function () {
    const query = searchInput.value.trim().toLowerCase();

    articles.forEach(article => {
      const title = article.querySelector('.article-name').textContent;
      const description = article.querySelector('.article-description').textContent;
      const folder = article.closest('.article-folder');
      const label = folder?.querySelector('summary').textContent || '';
      article.hidden = ![title, description, label].some(text => text.toLowerCase().includes(query));
    });

    folders.forEach(folder => {
      folder.hidden = !folder.querySelector('.post-container:not([hidden])');
      if (query) {
        if (!openBeforeSearch.has(folder)) openBeforeSearch.set(folder, folder.open);
        folder.open = !folder.hidden;
      } else if (openBeforeSearch.has(folder)) {
        folder.open = openBeforeSearch.get(folder);
        openBeforeSearch.delete(folder);
      }
    });
  });
});


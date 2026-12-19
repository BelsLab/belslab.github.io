# BelsLab Website V5
Static HTML/CSS/JS for GitHub Pages. Upload the contents of this directory.

## Projects
Edit projects.json. Only entries with published: true appear on the homepage. Order follows the JSON array. featured selects the large project card. page is an optional local HTML page; repository is an optional external link. The TurboWEAVE page reads its title, description, repository and sections from the matching id. No GitHub API is used. Empty or unavailable data hides the project list and logs errors only to the console. Direct detail pages retain their initial HTML title and description as fallback. The descriptions are provisional, not verified repository documentation.

Preview via HTTP (fetch does not normally work with file://): python -m http.server 8000, then open http://localhost:8000. Anime.js and Google Fonts are optional network dependencies; CSS and native animations remain available without them. Logo Studio is unchanged.

V6: About content in about.json; desktop project stagger 280ms; mobile individual scroll reveals; 2.8s project navigation; contained SVG artwork.

V7: TurboWEAVE landing sections are editable in projects.json. Architecture is conceptual, not a verified implementation diagram. icons.svg is an original local SVG sprite.

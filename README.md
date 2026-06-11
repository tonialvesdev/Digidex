# DigiDex

DigiDex is a Digimon encyclopedia built with React, Vite, and JavaScript. The project uses the [Digi-API](https://digi-api.com/) to list and display Digimon details, and also includes local data for Tamers and Digivices to enhance the experience.

## Features

* Name search with debounce.
* Paginated list with incremental loading.
* Responsive cards with images and loading states.
* Details modal with level, type, attribute, description, and skills.
* Error handling, empty state, and back-to-top button.
* Local sections for Tamers and Digivices.
* Custom header and favicon featuring Tailmon.

## Stack

* React
* Vite
* JavaScript
* Responsive CSS without a framework

## Asset Structure

* `public/images/brand`: favicon and Tailmon cutout used in the interface.
* `public/images/tamers`: local images of the Tamers.
* `public/images/digivices`: local images of the Digivices.
* `assets/source`: original or supporting files that do not need to be served directly by the app.

## How to Run

```bash
npm install
npm run dev
```

Then open the address displayed by Vite in the terminal.

## Scripts

* `npm run dev`: starts the development server.
* `npm run build`: generates the production build.
* `npm run preview`: previews the build locally.

## Sources and Credits

Main data provided by the [Digi-API](https://digi-api.com/). Information and visual references cite Wikimon, DigimonWiki, and local assets created for study/portfolio purposes.

Digimon and related images belong to their respective owners. This project was created for portfolio and educational purposes.

# WTWR Frontend

WTWR (What to Wear?) is a React frontend for browsing clothing items and suggesting what to wear based on the current weather. Visitors can browse items; signed-in users can manage their profile and clothing items.

## Features

The interface displays weather and matching items, supports registration and sign-in, and lets signed-in users add and delete their own items. It uses React Router for the profile route and React Context for user and temperature state.

## Stack

React, React Router, JavaScript, CSS and Vite. The frontend uses fetch to communicate with the API.

## Run locally

Install Node.js and npm, clone this repository, and from the repository directory run:

`npm install`

`npm run dev`

Open the local URL printed by Vite. The current frontend code points to the deployed API rather than automatically connecting to a local backend. Weather and account features depend on their respective services being available.

## Related project and deployment

[WTWR Backend](https://github.com/dagitgenie/se_project_express) contains the Express and MongoDB API.

The [documented deployment](https://allweatherwear.twilightparadox.com) timed out when checked on December 23, 2026; its availability is not verified.

## Earlier UI screenshot

The image below shows an earlier GitHub Pages UI (the gh-pages branch was last updated June 23, 2026). It predates the current main branch and does not verify the full-stack deployment.

![Earlier WTWR UI with weather banner and clothing cards](wtwr-early-ui.png)

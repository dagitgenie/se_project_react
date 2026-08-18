# WTWR (What to Wear?)

## About the Project

WTWR helps users choose clothing based on the current weather. Users can look through clothing items on the main page, create an account, sign in, and manage the clothes they added.

Live project: Live project: https://allweatherwear.twilightparadox.com

Back-end project: https://github.com/dagitgenie/se_project_express

## Functionality

The application can:

- Load the current weather and suggest matching clothes
- Show clothing items to all visitors
- Register new users and sign users in
- Keep users signed in with a saved token
- Protect the profile page from signed-out visitors
- Show the signed-in user's name and avatar
- Let signed-in users add clothing items
- Show only the current user's items on their profile
- Allow users to delete only the items they created
- Sign users out and remove their saved token

## Technologies Used

- React
- React Router
- JavaScript
- CSS
- Vite
- Fetch requests to connect the front end and back end
- React Context for current-user and temperature information

## Running the Project

Install the project packages:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The WTWR back-end server also needs to be running on port `3001`.

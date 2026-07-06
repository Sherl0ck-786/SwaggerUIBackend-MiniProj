# Swagger UI Backend Demo

This project is a small Express API that shows how Swagger UI works with an OpenAPI document.

## What to learn from it

- `app.js` contains the actual backend routes.
- `openapi.json` describes those routes in a machine-readable contract.
- Swagger UI reads that contract and turns it into an interactive web page at `/docs`.

## Install

```bash
npm install
```

## Run

```bash
npm start
```

Then open:

- http://localhost:3000/docs
- http://localhost:3000/health
- http://localhost:3000/books

## Study path

1. Open `/docs` and try the endpoints from the UI.
2. Compare each endpoint with the matching route in `app.js`.
3. Edit `openapi.json`, refresh Swagger UI, and watch the docs change.
4. Add a field to the `Book` schema and then update the route response to match.

## Suggested experiment

Try changing the POST `/books` request body schema and see how the Swagger UI updates after you refresh the page. Then compare the request body you send in the UI with the validation logic in `app.js`.
# Timestamp Microservice API

This is a Timestamp Microservice API built with Node.js and [bnjsx](https://www.npmjs.com/package/bnjsx) for the FreeCodeCamp backend certification project.

## About

This API accepts a date string or a Unix timestamp and returns a JSON response with:

- The Unix timestamp (in milliseconds)
- The UTC date string

It also handles invalid dates by returning an error message.

## How to Use

### API Endpoints

- `/api/:date?`

  - `date` is an optional parameter that can be:
    - A valid date string (e.g. `2015-12-25`)
    - A Unix timestamp in milliseconds (e.g. `1451001600000`)
    - Empty (returns current date and time)

### Examples

- Request: `/api/2015-12-25`  
  Response:
  ```json
  {
    "unix": 1451001600000,
    "utc": "Fri, 25 Dec 2015 00:00:00 GMT"
  }
  ```

* Request: `/api/1451001600000`
  Response:

  ```json
  {
    "unix": 1451001600000,
    "utc": "Fri, 25 Dec 2015 00:00:00 GMT"
  }
  ```

* Request: `/api/invalid-date`
  Response:

  ```json
  { "error": "Invalid Date" }
  ```

## Running Locally

1. Clone the repository:

```bash
git clone https://github.com/essefri/timestamp-api.git
```

2. Navigate to the project folder:

```bash
cd timestamp-api
```

3. Install dependencies:

```bash
npm install
```

4. Start the server:

```bash
npm start
```

5. Open your browser and visit:

```
http://localhost:3030/api
```

## Technologies Used

- Node.js
- bnjsx

## License

This project is open source and free to use.

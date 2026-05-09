## Body Parser

- Node.js receives incoming data as a **stream of raw bytes**, and Body-Parse is the "translator" that turns those bytes into a usable JavaScript object.

#### 1. The Problem: Data as a "Stream"

- When a client sends data (like a username and password) to your servers, it doesn't arrive as a neat package. Instead, it arrives in small pieces called **chunks**.
- Without a parser, you would have to manually listen for these chunks, concatenate them, and then covert them from a Buffer or String into an object.

#### 2. The Solution: How body-Parser Works

- Body-Parse is a middleware. It sits between the raw incoming request and your final route handler. It performs three main tasks:
  1. **Intercepts** the incoming request.
  2. **Reads** the entire stream of data.
  3. **Parses** the data based on the `Content-Type` header (e.g., JSON or URL-encoded).
  4. **Populates** the `req.body` object so you can access it instantly.

#### 3. Do you still need to install it?

- Before Express 4.16.0: You had to install the body-parser package separately via NPM.
- Express 4.16.0 and later: The functionality was built directly into Express. You no longer need the separate package, but you still need to "use" the functions.

#### Summary

You need a body parser because Express, by default, does not know how to handle the body of an incoming request. It provides the "pipes" (the request object), but the body parser provides the "filter" that makes the content readable and ready for your logic.

## GraphQL

#### Step 1: Define your GraphQL schema

- Every GraphQL server (including Apollo Server) uses a **schema** to define the structure of data that clients can query.
- In our example, we have created a server for querying a collection of books by title and author.

#### Step 2: Define your data set

- Now that we've defined the structure of our data, we can define the data itself.
- Apollo Server can fetch data from any source you connect to (including a database, a REST API, a static object, storage service, or even another GraphQL server). For this learning purpose we have hardcode the "Books" data.

#### Step 3: Define a resolver

- We've defined our data set, but Apollo Server doesn't know that it should _use_ that data set when it's executing a query. To fix this, we create a resolver.
- Resolvers tell Apollo Server how to fetch the data associated with a particular type. Because our `Book` array is hardcoded, the corresponding resolver is straightforward.

#### Step 4: Create an instance of `ApolloServer`

- We've defined our schema, data set, and resolver. Now we need provide this information to Apollo Server when we initialize it.

#### Step 5: Start the server

- `yarn run start`

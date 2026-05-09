import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
const fetchUsers = async () => {
    try {
        const response = await fetch('https://dummyjson.com/users');
        if (!response.ok) {
            throw new Error('Failed to fetch');
        }
        const data = (await response.json());
        return data.users;
    }
    catch (error) {
        console.log(error);
    }
};
const books = [
    {
        title: 'The Awakening',
        author: 'Kate Chopin',
    },
    {
        title: 'City of Glass',
        author: 'Paul Auster',
    },
];
/**
 * A schema is a collection of type definitions (hence "typeDefs") that together define the "shape" of queries that are executed against your data.
 */
const typeDefs = `#graphql

# This "Book" type defines the queryable fields for every book in our data source

type User {
    id: Int!
    firstName: String
    lastName: String
    age: Int!
    gender: String
    email: String
    phone: String
    username: String
}

type Book {
    title: String
    author: String
}


# The "Query" type is a special: it lists all of the available 
# queries that clients can execute, along with the return type for * # each. Int his case, the "books" query returns an array of zero or
# more Books (defined above)
type Query {
    getBooks: [Book]
    getUsers: [User]
}

`;
/**
 * Resolvers define how to fetch the types defined in your schema.
 * This resolver retrieves books from the "books" array above
 */
const resolvers = {
    Query: {
        getBooks: () => books,
        getUsers: fetchUsers,
    },
};
/**
 * The ApolloServer constructor requires two parameters:
 * 1. your schema definition and
 * 2. your set of resolvers
 */
const server = new ApolloServer({
    typeDefs,
    resolvers,
});
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});
console.log(`Server ready at: ${url}`);

import './App.css';
import { useQuery } from '@apollo/client/react';
import { gql, type TypedDocumentNode } from '@apollo/client';
import type { GetAllBooksQuery } from './gql/graphql';

const GET_ALL_BOOKS: TypedDocumentNode<GetAllBooksQuery> = gql`
  query GetAllBooks {
    getBooks {
      title
      author
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_ALL_BOOKS);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <>
      <section id="center">
        <p>My First Apollo App</p>

        {data?.getBooks?.map((book) => {
          return (
            <div key={book?.title} className="">
              <p className="">Title: {book?.title}</p>
              <p>Author: {book?.author}</p>
            </div>
          );
        })}
      </section>
    </>
  );
}

export default App;

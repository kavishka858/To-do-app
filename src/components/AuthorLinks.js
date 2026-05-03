import React from 'react';

const authors = [
  {
   
  },
  
];

export default function AuthorLinks() {
  return (
    <div className="author-links">
   
     

        {authors.map((author) => (
          <li key={author.url}>
            <a href={author.url} target="_blank" rel="noopener noreferrer">
              {author.name}
            </a>
          </li>
        ))}
      
      <dev>


      <h3><b>heir daily tasks effectively</b></h3>
       </dev>
    </div>
  );
}
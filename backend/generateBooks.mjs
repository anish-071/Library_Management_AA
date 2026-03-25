import fs from 'fs';

const categories = ['Fiction', 'Science', 'Technology', 'History'];
const queries = {
  'Fiction': 'fiction',
  'Science': 'science',
  'Technology': 'technology,computers,software',
  'History': 'history,ancient'
};

let allBooks = [];
const defaultImage = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop';

async function generate() {
  try {
    for (const cat of categories) {
      // Fetch 40 books per category to get ~160 total across 4 categories
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=subject:${queries[cat]}&maxResults=40&langRestrict=en&printType=books&orderBy=relevance`);
      const data = await res.json();
      
      if (data.items) {
        data.items.forEach(item => {
          if (item.volumeInfo && item.volumeInfo.title && item.volumeInfo.authors && item.volumeInfo.description) {
            
            // Clean the data to avoid JS syntax errors when stringifying into file
            let title = item.volumeInfo.title.replace(/'/g, "\\'").replace(/"/g, '\\"');
            let author = item.volumeInfo.authors[0].replace(/'/g, "\\'").replace(/"/g, '\\"');
            let descRaw = item.volumeInfo.description.substring(0, 400) + '...';
            // Also replace newlines with spaces to avoid breaking JS strings
            let description = descRaw.replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/[\n\r]+/g, ' ');
            let image = item.volumeInfo.imageLinks && item.volumeInfo.imageLinks.thumbnail 
              ? item.volumeInfo.imageLinks.thumbnail.replace('http:', 'https:') 
              : defaultImage;
            
            allBooks.push({
              title,
              author,
              category: cat,
              description,
              image
            });
          }
        });
      }
    }
    
    let content = 'const books = [\n';
    allBooks.forEach(b => {
      content += `  {
    title: '${b.title}',
    author: '${b.author}',
    category: '${b.category}',
    description: '${b.description}',
    image: '${b.image}',
  },\n`;
    });
    content += '];\n\nexport default books;\n';
    
    fs.writeFileSync('./data/books.js', content);
    console.log(`Successfully generated ${allBooks.length} books.`);
  } catch (err) {
    console.error(err);
  }
}

generate();

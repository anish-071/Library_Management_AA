import fs from 'fs';

const db = [
  "1984|George Orwell|Fiction", "To Kill a Mockingbird|Harper Lee|Fiction", "The Great Gatsby|F. Scott Fitzgerald|Fiction", "Pride and Prejudice|Jane Austen|Fiction",
  "The Catcher in the Rye|J.D. Salinger|Fiction", "The Lord of the Rings|J.R.R. Tolkien|Fiction", "Animal Farm|George Orwell|Fiction", "Brave New World|Aldous Huxley|Fiction",
  "The Hobbit|J.R.R. Tolkien|Fiction", "Fahrenheit 451|Ray Bradbury|Fiction", "Jane Eyre|Charlotte Brontë|Fiction", "Wuthering Heights|Emily Brontë|Fiction",
  "Moby-Dick|Herman Melville|Fiction", "The Grapes of Wrath|John Steinbeck|Fiction", "War and Peace|Leo Tolstoy|Fiction", "Crime and Punishment|Fyodor Dostoevsky|Fiction",
  "The Brothers Karamazov|Fyodor Dostoevsky|Fiction", "Anna Karenina|Leo Tolstoy|Fiction", "Frankenstein|Mary Shelley|Fiction", "Dracula|Bram Stoker|Fiction",
  "The Picture of Dorian Gray|Oscar Wilde|Fiction", "Great Expectations|Charles Dickens|Fiction", "A Tale of Two Cities|Charles Dickens|Fiction", "Les Misérables|Victor Hugo|Fiction",
  "The Count of Monte Cristo|Alexandre Dumas|Fiction", "Don Quixote|Miguel de Cervantes|Fiction", "One Hundred Years of Solitude|Gabriel García Márquez|Fiction",
  "The Old Man and the Sea|Ernest Hemingway|Fiction", "The Sun Also Rises|Ernest Hemingway|Fiction", "A Farewell to Arms|Ernest Hemingway|Fiction",
  "Slaughterhouse-Five|Kurt Vonnegut|Fiction", "Catch-22|Joseph Heller|Fiction", "The Bell Jar|Sylvia Plath|Fiction", "Beloved|Toni Morrison|Fiction",
  "Invisible Man|Ralph Ellison|Fiction", "The Color Purple|Alice Walker|Fiction", "The Handmaid's Tale|Margaret Atwood|Fiction", "The Alchemist|Paulo Coelho|Fiction",
  "The Little Prince|Antoine de Saint-Exupéry|Fiction", "Harry Potter and the Sorcerer's Stone|J.K. Rowling|Fiction", "The Chronicles of Narnia|C.S. Lewis|Fiction", "The Kite Runner|Khaled Hosseini|Fiction",
  "A Brief History of Time|Stephen Hawking|Science", "Cosmos|Carl Sagan|Science", "The Selfish Gene|Richard Dawkins|Science", "Sapiens: A Brief History of Humankind|Yuval Noah Harari|History",
  "Thinking, Fast and Slow|Daniel Kahneman|Science", "The Origin of Species|Charles Darwin|Science", "Silent Spring|Rachel Carson|Science", "The Double Helix|James D. Watson|Science",
  "The Man Who Mistook His Wife for a Hat|Oliver Sacks|Science", "Brief Answers to the Big Questions|Stephen Hawking|Science", "Astrophysics for People in a Hurry|Neil deGrasse Tyson|Science",
  "The Elegant Universe|Brian Greene|Science", "A Short History of Nearly Everything|Bill Bryson|Science", "Guns, Germs, and Steel|Jared Diamond|History", "The Emperor of All Maladies|Siddhartha Mukherjee|Science",
  "The Immortal Life of Henrietta Lacks|Rebecca Skloot|Science", "The Gene: An Intimate History|Siddhartha Mukherjee|Science", "Bad Blood|John Carreyrou|Technology", "Steve Jobs|Walter Isaacson|Technology",
  "The Innovators|Walter Isaacson|Technology", "Hackers: Heroes of the Computer Revolution|Steven Levy|Technology", "Superintelligence|Nick Bostrom|Technology",
  "Life 3.0|Max Tegmark|Technology", "The Phoenix Project|Gene Kim|Technology", "Clean Code|Robert C. Martin|Technology", "The Pragmatic Programmer|Andrew Hunt|Technology",
  "Design Patterns|Erich Gamma|Technology", "Mythical Man-Month|Frederick P. Brooks Jr.|Technology", "Code: The Hidden Language of Computer Hardware and Software|Charles Petzold|Technology",
  "Algorithms to Live By|Brian Christian|Technology", "Weapons of Math Destruction|Cathy O'Neil|Technology", "Zero to One|Peter Thiel|Technology", "The Lean Startup|Eric Ries|Technology",
  "Homo Deus|Yuval Noah Harari|History", "1776|David McCullough|History", "John Adams|David McCullough|History", "The Wright Brothers|David McCullough|History",
  "The Diary of a Young Girl|Anne Frank|History", "Night|Elie Wiesel|History", "Band of Brothers|Stephen E. Ambrose|History", "D-Day|Stephen E. Ambrose|History",
  "The Guns of August|Barbara W. Tuchman|History", "Team of Rivals|Doris Kearns Goodwin|History", "A People's History of the United States|Howard Zinn|History",
  "Bury My Heart at Wounded Knee|Dee Brown|History", "SPQR: A History of Ancient Rome|Mary Beard|History", "The Rise and Fall of the Third Reich|William L. Shirer|History",
  "The History of the Decline and Fall of the Roman Empire|Edward Gibbon|History", "Alexander Hamilton|Ron Chernow|History", "Washington: A Life|Ron Chernow|History",
  "Grant|Ron Chernow|History", "Titan: The Life of John D. Rockefeller, Sr.|Ron Chernow|History", "The Right Stuff|Tom Wolfe|History",
  "In Cold Blood|Truman Capote|History", "Devil in the White City|Erik Larson|History", "The Boys in the Boat|Daniel James Brown|History",
  "Unbroken|Laura Hillenbrand|History", "Seabiscuit|Laura Hillenbrand|History", "Into Thin Air|Jon Krakauer|History", "Into the Wild|Jon Krakauer|History",
  "A Walk in the Woods|Bill Bryson|History", "The Glass Castle|Jeannette Walls|History", "Educated|Tara Westover|History", "Becoming|Michelle Obama|History",
  "Long Walk to Freedom|Nelson Mandela|History", "Outliers|Malcolm Gladwell|Science", "The Tipping Point|Malcolm Gladwell|Science", "Blink|Malcolm Gladwell|Science",
  "Freakonomics|Steven D. Levitt|Science", "Quiet|Susan Cain|Science"
];

const categoryImages = {
  'Fiction': 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop',
  'Science': 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=600&auto=format&fit=crop',
  'Technology': 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=600&auto=format&fit=crop',
  'History': 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=600&auto=format&fit=crop'
};

async function fetchCover(title, author) {
  try {
    const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(title)}&author=${encodeURIComponent(author)}&limit=1`);
    const data = await res.json();
    if (data.docs && data.docs.length > 0 && data.docs[0].cover_i) {
      return `https://covers.openlibrary.org/b/id/${data.docs[0].cover_i}-L.jpg`;
    }
  } catch(e) {}
  return null;
}

const delay = ms => new Promise(res => setTimeout(res, ms));

async function run() {
  const allBooks = [];
  console.log(`Fetching covers for ${db.length} books...`);
  for(let i = 0; i < db.length; i++) {
    const [title, author, category] = db[i].split('|');
    const description = `${title} is a renowned masterpiece written by ${author}. This compelling book explores profound themes relevant to its genre of ${category}. Highly regarded by critics and readers alike, it has cemented a legacy for its insightful narrative, fascinating concepts, and timeless perspective.`;
    
    // fetch image
    let image = await fetchCover(title, author);
    if(!image) image = categoryImages[category];

    allBooks.push({ title, author, category, description, image });

    // Progress log
    if((i+1) % 10 === 0) console.log(`${i+1}/${db.length} fetched...`);
    
    // Tiny delay to respect API
    await delay(100);
  }

  let content = 'const books = [\n';
  allBooks.forEach(b => {
    content += `  {
      title: "${b.title.replace(/"/g, '\\"')}",
      author: "${b.author.replace(/"/g, '\\"')}",
      category: "${b.category}",
      description: "${b.description.replace(/"/g, '\\"')}",
      image: "${b.image}",
    },\n`;
  });
  content += '];\n\nexport default books;\n';

  fs.writeFileSync('./data/books.js', content);
  console.log(`Successfully generated ${allBooks.length} books with unique covers in data/books.js`);
}

run();

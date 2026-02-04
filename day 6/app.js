
const books = [    
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Fiction", available: true },
    { title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", available: false },
    { title: "The Guns of August", author: "Barbara Tuchman", category: "History", available: true },
    { title: "Jurassic Park", author: "Michael Crichton", category: "Fiction", available: false },
    { title: "Cosmos", author: "Carl Sagan", category: "Science", available: true },
    { title: "The Innovators", author: "Walter Isaacson", category: "Technology", available: true },
    { title: "1984", author: "George Orwell", category: "Fiction", available: false },
    { title: "Sapiens", author: "Yuval Noah Harari", category: "History", available: true },    
    { title: "The Selfish Gene", author: "Richard Dawkins", category: "Science", available: false },
    { title: "Steve Jobs", author: "Walter Isaacson", category: "Technology", available: true },
    { title: "To Kill a Mockingbird", author: "Harper Lee", category: "Fiction", available: true },
    { title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "History", available: false }
    
];

const input = document.getElementById('searchInput');
const dropdown = document.getElementById('categoryFilter');
const resultsDiv = document.getElementById('results');

const displayBooks = () => {
    const searchTerm = input.value.toLowerCase();
    const category = dropdown.value; 

    
    const filtered = books.filter(b => {
        const matchesSearch = b.title.toLowerCase().includes(searchTerm);
        const matchesCat = category === "All" || b.category === category;
        return matchesSearch && matchesCat;
    });


    resultsDiv.innerHTML = "";

    if (filtered.length === 0) {
        resultsDiv.innerHTML = "<h2>No books found! Go home!</h2>";
        return;                  
    }

    
    filtered.forEach(book => {
        
        let displayTitle = book.title;
        if (searchTerm !== "") {
            const regex = new RegExp(`(${searchTerm})`, "gi");
            displayTitle = book.title.replace(regex, `<span class="highlight">$1</span>`);
        }

        const card = `
            <div class="book-card">
                <h3>${displayTitle}</h3>
                <p>By: ${book.author}</p>
                <small>Category: ${book.category}</small><br><br>
                <span class="${book.available ? 'available' : 'issued'}">
                    ${book.available ? 'Available' : 'Issued'}
                </span>
            </div>
        `;
        resultsDiv.innerHTML += card;
    });
};


input.addEventListener('keyup', displayBooks);
dropdown.addEventListener('change', displayBooks);


displayBooks();
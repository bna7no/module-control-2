// Завдання 1
function analyzeScores(students) {
    const passed = students
        .filter(student => student.score >= 60)
        .map(student => student.name);

    const failed = students
        .filter(student => student.score < 60)
        .map(student => student.name);

    const average = students.reduce((sum, student) => sum + student.score, 0) / students.length;

    const bestStudent = students.reduce((best, student) => {
        return student.score > best.score ? student : best;
    });

    return {
        passed,
        failed,
        average,
        best: bestStudent.name
    };
}

const students = [
    { name: "Іван", score: 85 },
    { name: "Марія", score: 42 },
    { name: "Олег", score: 93 },
    { name: "Анна", score: 55 }
];

console.log("Завдання 1:");
console.log(analyzeScores(students));


// Завдання 2
function createCounter(initial) {
    let value = initial;

    return {
        increment() {
            value++;
            return value;
        },

        decrement() {
            value--;
            return value;
        },

        getValue() {
            return value;
        },

        reset() {
            value = initial;
            return value;
        }
    };
}

const counter = createCounter(10);

console.log("Завдання 2:");
console.log(counter.increment());
console.log(counter.increment());
console.log(counter.decrement());
console.log(counter.getValue());
console.log(counter.reset());
console.log(counter.getValue());


// Завдання 3
async function fetchUserPosts(userId) {
    try {
        const userResponse = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

        if (!userResponse.ok) {
            throw new Error("Не вдалося отримати користувача");
        }

        const user = await userResponse.json();

        const postsResponse = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);

        if (!postsResponse.ok) {
            throw new Error("Не вдалося отримати пости");
        }

        const posts = await postsResponse.json();

        return {
            name: user.name,
            email: user.email,
            postsCount: posts.length
        };

    } catch (error) {
        return {
            error: "Не вдалося завантажити дані"
        };
    }
}


// Завдання 4
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    info() {
        return `${this.title} — ${this.author} (${this.year})`;
    }
}

class EBook extends Book {
    constructor(title, author, year, fileSize) {
        super(title, author, year);
        this.fileSize = fileSize;
    }

    info() {
        return `${this.title} — ${this.author} (${this.year}), ${this.fileSize} MB`;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(book) {
        this.books.push(book);
    }

    findByAuthor(author) {
        return this.books.filter(book => book.author === author);
    }

    getNewest() {
        return this.books.reduce((newest, book) => {
            return book.year > newest.year ? book : newest;
        });
    }
}

const lib = new Library();

lib.addBook(new Book("Кобзар", "Шевченко", 1840));
lib.addBook(new EBook("JS Guide", "MDN", 2024, 15));
lib.addBook(new Book("Тіні забутих предків", "Коцюбинський", 1911));


// Запуск завдань 3 і 4 по порядку
async function main() {
    console.log("Завдання 3:");
    const result = await fetchUserPosts(1);
    console.log(result);

    console.log("Завдання 4:");
    console.log(lib.findByAuthor("Шевченко"));
    console.log(lib.getNewest().info());
}

main();
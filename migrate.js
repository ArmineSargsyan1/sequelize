 import * as Models from "./models/index.js";

 const { Author, Books, Members, Borrowings } = Models;

 (async () => {

   const list = [
     Author,
     Books,
     Members,
     Borrowings,
   ];

   for (const model of list) {
     await model.sync({ alter: true });
     console.log(`${model.name} synced successfully`);
   }

   try {

     const author1 = await Author.create({
       firstName: 'Jane',
       lastName: 'Austen',
       email: 'jante@example.com',
       birthYear: 1775
     });

     const author2 = Author.create({
       firstName: 'George',
       lastName: 'Orwell',
       email: 'george@example.com',
       birthYear: 1903
     });

     console.log(author2, author1)

     const book1 = await Books.create({
       title: 'Pride',
       isbn: '1234567890123',
       publishedYear: 1813,
       genre: 'Romance',
       price: 15.99,
       authorId: author1.id
     });

     const book2 = await Books.create({
       title: '1984',
       isbn: '9876543210123',
       publishedYear: 1949,
       genre: 'Dystopian',
       price: 12.5,
       authorId: author2.id
     });

     console.log('Books created:', book1.title, ',', book2.title);

     const member1 = await Members.create({
       firstName: 'Alice',
       lastName: 'Smith',
       email: 'alice@example.com'
     });

     const member2 = await Members.create({
       firstName: 'Bob',
       lastName: 'Johnson',
       email: 'bob@example.com',
       membershipType: 'inactive'
     });

     console.log('Members created:');
     console.log(member1.getFullName(), 'active?', member1.isActive());
     console.log(member2.getFullName(), 'active?', member2.isActive());

     await member1.addBook(book1, {
       through: { borrowDate: new Date(), status: 'borrowed' }
     });

     await member2.addBook(book2, {
       through: { borrowDate: new Date(), status: 'borrowed' }
     });

     console.log('Books borrowed successfully');


   } catch (error) {
     console.error('Error:', error);
   }
 })();





 // import * as Models from "./models/index.js";
 //
 // (async () => {
 //   try {
 //     const list = [
 //       Models.Author,
 //       Models.Books,
 //       Models.Members,
 //       Models.Borrowings,
 //     ];
 //
 //     for (const model of list) {
 //       await model.sync({ alter: true });
 //       console.log(`${model.name} synced successfully`);
 //     }
 //
 //     const sampleAuthor = await Models.Author.create({
 //       firstName: 'Jane',
 //       lastName: 'Austen',
 //       email: 'jane@example.com'
 //     });
 //
 //     console.log('Full Name:', sampleAuthor.getFullName());
 //
 //   } catch (e) {
 //     console.error("Error:", e);
 //   }
 // })();

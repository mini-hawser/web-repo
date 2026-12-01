const express= require('express');
const app= express();
app.use(express.json());
let books=[
    {id:1, title:'ay 7aga', author:'ana',year:2023,available:true},
    {id:2, title:'ay 7aga 2', author:'tarek',year:2022,available:false},
    {id:3, title:'ay 7aga 3', author:'marwan',year:2021,available:true}
]
app.get('/books',(req,res)=>{
    res.status(200).send(JSON.stringify(books));

});
app.get('/books/:id',(req,res)=>{
   const book=books.find(book => book.id === parseInt(req.params.id));
   if (book) {
       res.status(200).send(JSON.stringify(book));
   } else {
       res.status(404).send("404 not found");
   }
});
app.post('/books',(req,res)=>{
    const id= books.length + 1;
    const {title, author, year}= req.body;
    if(title && author && year){
    const book={id, title, author, year, available:true};
    books.push(book);
    res.status(201).send(JSON.stringify(book));
    }
    else{
        res.status(400).send("Invalid book");
    } 
});
app.delete('/books/:id',(req,res)=>{
    const book=books.find(book => book.id === parseInt(req.params.id));

    if (book) {
        books.splice(books.indexOf(book), 1);
        res.status(200).send("Book deleted");
    } else {
        res.status(404).send("404 not found");
    }
});
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
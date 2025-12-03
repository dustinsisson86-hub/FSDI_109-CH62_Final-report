const catalog = [
    {
        "title":"55 in Flat Screen",
        "category":"Electronics",
        "price":499.00,
        "image":"tv.png",
        "id":"1",

 },
  {
        "title":"Sound Bar",
        "category":"Electronics",
        "price":127.00,
        "image":"soundbar.png ",
        "id":"2",

 },
  {
        "title":"CH62 Headphones",
        "category":"Electronics",
        "price":25.00,
        "image":"headphones.png",
        "id":"3"

 },
  {
        "title":"Smart Watch",
        "category":"Electronics",
        "price":115.00,
        "image":"smartwatch.png ",
        "id":"4",
 },
   {
         "title":" CH Shoes", 
         "category":"Shoes",
         "price":92.00,
         "image":"shoes.png",
         "id":"5",
 },
   {
         "title":"CH Hoodie", 
         "category":"Clothes",
         "price":32.00,
         "image":"hoodie.png",
         "id":"6",
 },
 {
         "title":" CH62 Shoes", 
         "category":"Shoes",
         "price":82.00,
         "image":"shoes-2.png",
         "id":"7",
   },
     {
         "title":" Oranges", 
         "category":"Grocery",
         "price":4.50,
         "image":"oranges.png",
         "id":"8",
 },
]
class DataService{
    getProducts(){
        return catalog;
    }
}
export default DataService;
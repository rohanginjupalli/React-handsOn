// tasks 
//  1. Make API request to "https://jsonplaceholder.typicode.com/users" and get array of Users. Display each user in a Card.
// 2. Create a Product state as { pid:100, name:"TV", mrp:500000}. Create 3 buttons with 15%, 25% and 50% discount labels. When you click on the buttons, that specific discount price on MRP should be displayed.
import Users from './components/Users'
import Product from './components/Product';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {  
  return (
    <>
      <Users />
      <Product />
    </>
  )
}

export default App

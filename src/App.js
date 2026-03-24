import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproducts from './components/Addproducts';
import Getproducts from './components/Getproducts';
import Makepayment from './components/Makepayment';
import Notfound from './components/Notfound';
import Mycarousel from './components/Mycarousel';
function App() {
  return (
    <Router>
    <div className="App">
      <header className="App-header">
      <h2 className='text-danger'>  Welcome to tabbie fashion closet</h2>
      </header>
      <nav>
        <Link to="/" className='btn btn-dark btn-sm m-1 text-danger'>Home</Link>
        <Link to="/addproducts" className='btn btn-dark btn-sm m-1 text-danger'>Add products</Link>
        <Link to="/signin" className='btn btn-dark btn-sm m-1 text-danger'>Signin</Link>
        <Link to="/signup" className='btn btn-dark btn-sm m-1 text-danger'>Signup</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Getproducts/>}/>
        <Route path='/signup'element={<Signup/>}/>
        <Route path='/signin'element={<Signin/>}/>
        <Route path='/addproducts' element={<Addproducts/>}/>
        <Route path='/makepayment' element={<Makepayment/>}/>
        <Route path='*'element={<Notfound/>}/>
        {/* <Route path='/mycarousel' element={<Mycarousel/>}/> */}

      </Routes>
    </div>
    </Router>
  );
}

export default App;

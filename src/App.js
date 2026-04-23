import Navbar from "./componets/navbar";
import Search from "./componets/search";
import Products from "./componets/products";
import About from "./componets/about";
import Footer from "./componets/footer";

function App(){
    return(
        <>
        <Navbar></Navbar>
        <Search></Search>
        <Products></Products>
        <About></About>
        <Footer></Footer>
        </>
    )
}

export default App
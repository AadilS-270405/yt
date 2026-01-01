import Categories from "./Categories";
import Navbar from "./Navbar";
import Shortcuts from "./Shortcuts";
import Style from './Main.module.css'
import Thumbnails from "./thumbnails";
function Main(){
    return(
    <div className={Style.main}>
    <Shortcuts></Shortcuts>
    <Categories></Categories>
    <hr></hr>
    <div>
        <h2 style={{color:'grey'}}>Reccomendations for you</h2>
        <div>
            <Thumbnails></Thumbnails>
        </div>
    </div>
    </div>)
}
export default Main
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"
import Style from './Home.module.css'
import Main from "./Main"
function Home(){
    return(
    <div className={Style.home}>
        <div className={Style.nav}>
        <Sidebar ></Sidebar>
        </div>
        <div className={Style.side}>
        <Navbar ></Navbar>
        <Main></Main>
    </div>
    </div>)
}
export default Home
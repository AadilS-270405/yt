import Style from './Navbar.module.css'
import Analytics from '../assets/analytics.svg'
import Facebook from '../assets/facebook-messenger.svg'
function Navbar(){
    return(
    <div className={Style.container}>
        <div>
            <input type="text" placeholder='Search'/>
        </div>
        <div className={Style.nav}>
            <h2 className={Style.h}>+ Create</h2>
            <img src={Analytics} width={25} height={25} className={Style.img}></img>
            <img src={Facebook} width={25} height={25} className={Style.img}></img>
            <i class="fa-solid fa-circle-user" ></i>
        </div>
    </div>)
}
export default Navbar
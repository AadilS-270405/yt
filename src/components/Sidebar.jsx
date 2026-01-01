import Style from './Sidebar.module.css'
import Panel from './Panel'
function Sidebar(){
    return(
    <div className={Style.sidee}>
        <div>
            <h1 className={Style.hee}>BilBili</h1>
        </div>
        <div>
            <Panel text="Home"/>
            <Panel text="Anime"/>
            <Panel text="Trading"/>
            <Panel text="Category"/>
            <hr></hr>
            <Panel text="History"/>
            <Panel text="Save Videos"/>
            <Panel text="Top Up"/>
        </div>
        <div>
            <hr></hr>
            <h3 style={{color:'grey'}}>Favorite channels</h3>
            <Panel text="Dipu Paul"/>
            <Panel text="Mr.Beast"/>
            <Panel text="Aadil S"/>
        </div>
    </div>)
}
export default Sidebar
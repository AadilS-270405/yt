import Channel from "./Channel";
import Style from './Shortcuts.module.css'
function Shortcuts(){
    return(
    <div className={Style.channels}>
        <Channel logo="https://cdn5.f-cdn.com/contestentries/1591595/34661747/5d775489ee9b5_thumbCard.jpg" name="Tomato"></Channel>
        <Channel logo="https://cdn.logojoy.com/wp-content/uploads/20200402144612/smoshlogo.png" name ="SMOSH"></Channel>
        <Channel logo="https://cdn.logojoy.com/wp-content/uploads/20200405164118/d2f3d2bdc52aa77736af619ca24e4bb2.jpg" name="BA"></Channel>
        <Channel logo="https://cdn.logojoy.com/wp-content/uploads/20200407101401/voxyoutube.png" name="VOX"></Channel>
        <Channel logo="https://cdn.logojoy.com/wp-content/uploads/20200407101634/netflix.png" name="Netflix"></Channel>
    </div>)
}
export default Shortcuts
import Category from "./Category";
import Style from './Categories.module.css'
function Categories(){
    return(
        <div className={Style.cats}>
            <Category name="action"></Category>
            <Category name="adventure"></Category>
            <Category name="vlogs"></Category>
            <Category name="cooking"></Category>
            <Category name="gaming"></Category>
            <Category name="anime"></Category>
        </div>
    )
}
export default Categories
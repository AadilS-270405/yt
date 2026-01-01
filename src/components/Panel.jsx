import Style from './Panel.module.css'
function Panel(props)
{
    return(
        <div>
            <h2 className={Style.pan}>{props.text}</h2>
        </div>
    )
}
export default Panel
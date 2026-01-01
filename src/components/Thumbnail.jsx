import Style from './Thumbnail.module.css'
function Thumbnail(props)
{
    return(
        <div className={Style.thh}>
            <img src={props.img} alt="" width={400} height={200} />
            <h2>{props.title}</h2>
        </div>
    )
}
export default Thumbnail
import Style from './Channel.module.css'
function Channel(props){
    return(<div className={Style.channel}>
        <img className={Style.img} src={props.logo} alt="" width={50} height={50}/>
        <h4>{props.name}</h4>
    </div>)
}
export default Channel
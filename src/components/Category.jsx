import Style from './Category.module.css'
function Category(props)
{
    return(
    <h2 className={Style.cat}>{props.name}</h2>)
}
export default Category
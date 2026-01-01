import Style from './Thumbnails.module.css'
import Thumbnail from './thumbnail'
function Thumbnails()
{
    return(
        <div className={Style.thumb}>
            <Thumbnail img="https://forum.bricksbuilder.io/uploads/default/original/2X/b/b925582ef1763a128d847339917f260e65830351.jpeg" title="How to make money"></Thumbnail>
            <Thumbnail img="https://substackcdn.com/image/fetch/$s_!gv3c!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Feb1c1d6e-dc2e-4139-87a0-3e3c25258900_616x349.jpeg" title="Mr. Beast Last to survive"></Thumbnail>
            <Thumbnail img="https://mlvg2k7mojo7.i.optimole.com/cb:tNVF.20a/w:1200/h:800/q:85/f:best/dpr:2/https://visionvix.com/wp-content/uploads/2025/10/Untitled-design-2025-10-25T143257.226.jpg " title="Amazing AI tools"></Thumbnail>
            <Thumbnail img="https://louisem.com/wp-content/uploads/2017/06/youtube-thumbnail.jpg" title="Youtube"></Thumbnail>
            <Thumbnail img="https://louisem.com/wp-content/uploads/2017/06/youtube-thumbnail-FB.jpg" title="Thumbnail"></Thumbnail>
            <Thumbnail img="https://louisem.com/wp-content/uploads/2023/03/why-colors-important-FB.jpg" title="Why colors are important"></Thumbnail>
        </div>
    )
}
export default Thumbnails
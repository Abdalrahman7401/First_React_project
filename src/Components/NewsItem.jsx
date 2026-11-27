import { useContext } from "react";
import { NewsProviderContext } from "../Context/NewsContext";

export default function NewsItem({news}) {
    const { dispatsh } = useContext(NewsProviderContext)
    function handelDelete() {
        dispatsh({
            type: "DELETE",
            payload:news.id
        })
    }
    return (
        <div>
            <h4>{news.title}</h4>
            <span> Publisher:{news.publisher} | Date:{news.date}</span>
            <p>{news.content}</p>
            <button onClick={handelDelete}>Delete</button>
        </div>
    )
}
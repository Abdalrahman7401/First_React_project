import { useContext } from "react";
import NewsItem from "./NewsItem";
import { NewsProviderContext } from "../Context/NewsContext";

export default function NewsList() {
    const { state } = useContext(NewsProviderContext)
    if (!state) {
        return true
    }
    return (
        <div>
            {state.map((news) => (
                <NewsItem key={news.id} news={news} />
            ))}
        </div>
    )
}
import { useContext, useState } from "react";
import { NewsProviderContext } from "../Context/NewsContext";

export default function NewsForm() {
    const [title,setTitle]=useState("")
    const [publisher,setPublisher]=useState("")
    const [date,setDate]=useState("")
    const [content, setContent] = useState("")
    const { dispatsh } = useContext(NewsProviderContext)
    const {state} = useContext(NewsProviderContext)
    function handeSubmit() {
        dispatsh({
            type: "ADD",
            payload:{title,publisher,date,content}
        })
        setTitle("")
        setPublisher("")
        setDate("")
        setContent("")
    }
    return (
        <div>
            <form onSubmit={(e) => { e.preventDefault(), handeSubmit() }}>
                <input type="text" value={title} onChange={(e)=>(setTitle(e.target.value))} placeholder="Enter Title..."/>
                <input type="text" value={publisher} onChange={(e) => (setPublisher(e.target.value))} placeholder="Enter Publisher Name..." />
                <br />
                <input type="date" value={date} onChange={(e)=>(setDate(e.target.value))} placeholder="Enter Date..."/>
                <textarea type="text" value={content} onChange={(e) => (setContent(e.target.value))} placeholder="Enter Content..." />
                <br />
                <button type="submit">Add News</button>
            </form>
        </div>
    )
}
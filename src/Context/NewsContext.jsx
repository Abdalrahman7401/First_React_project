import { createContext, useReducer } from "react";
import { newsReduser } from "../Reduser/newsReduser";

export const NewsProviderContext = createContext(null)

export default function NewsContext({children}) {
    const [state, dispatsh] = useReducer(newsReduser, [])
    return (
        <NewsProviderContext.Provider value={{ state, dispatsh }}>
            {children}
        </NewsProviderContext.Provider>
    )
}
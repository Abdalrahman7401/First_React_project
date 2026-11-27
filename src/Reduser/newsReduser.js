export function newsReduser(state,action) {
    switch (action.type) {
        case "ADD":
            return [...state, {
                id: Date.now(),
                title: action.payload.title,
                publisher: action.payload.publisher,
                date: action.payload.date,
                content:action.payload.content,
            }]
        case "DELETE":
            return state.filter((news)=> news.id !== action.payload)
        default:
            return state
    }
}
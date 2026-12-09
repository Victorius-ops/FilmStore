function Generic {

    function getvalue<T>(item: T) {
        return item
    }
    getValue<number | string>(false)
    getvalue(10)
    getvalue("hello")
    getvalue(true)

    function getfirst<T>(items: T) {
        let item = items[1]
        return item
    }
    getFirst<number>([10, 20, 30])

    getFirst<string>([
    "Alex",
    "John",
    "Max"
    ])
    getFirst(false)
    return(
        <>
        <h2>Hello </h2>
        </>
    )
}
export default Generic
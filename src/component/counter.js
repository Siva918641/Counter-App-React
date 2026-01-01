import react, {useState} from "react"

function Counter()
{
    var [count, setCount] = useState(0)

    function Increment()
    {
        setCount(count+1)
    }

    function Decrement()
    {
        setCount(count-1)
    }

    return(
        <>
        <h1>{count}</h1>
        <button onClick={Increment}>Inc(+)</button>
        <button onClick={Decrement}>Dec(-)</button>
        </>
    )

}

export default Counter

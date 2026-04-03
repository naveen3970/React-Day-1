

function Info() {
    const information={
        library:"React",
        Version:"18+",
        type:"javascript library",
        usecase:"user interface"
    }
    return(
    <>
        <p>{information.library}</p>
        <p>{information.Version}</p>
        <p>{information.type}</p>
        <p>{information.usecase}</p>
    </>
    )
}
export default Info
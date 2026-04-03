function Features() {
    const arr=["Virtual DOM"," State Management","JSX (JavaScript XML)","One-Way Data Binding"]
    return(
   
    <ul>
      {arr.map((item,index) => (
        <li key={index}>
          {item}
        </li>
      ))}
    </ul>
    )
}

export default Features

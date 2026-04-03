function Profilecard() {
    
    const user={
        name:"john",
        role:"Developer",
        company:"google",
        age:25

    }
    return(
        <div className="profile">
            <p>Name is {user.name}</p>
            <p>Role is {user.role}</p>
            <p>Company is {user.company}</p>
            <p>Age is {user.age}</p>
           
        </div>
        )
}
export default Profilecard
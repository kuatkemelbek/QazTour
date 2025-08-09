function Ternary () {
    const temperatyure = 30
    return (
        <div>
       {temperatyure>30? <h1>cold</h1> : temperatyure<30 }
        </div>
    );
}

export default Ternary;
function Button(props) {
    return (
        <div>
            <h1>Loading Button Component</h1>
            <button style={{ backgroundColor: props.color }}>
                {props.name} Button
            </button>
        </div>
    )
}

export default Button;
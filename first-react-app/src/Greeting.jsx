function Greeting(){
    return <h1>Hi my name is Dev how are you</h1>
}

//destructuring using directly ({text, color, fontSize}) instead of (props)
function Button(props){
  const buttonStyle = {
    color : props.color,
    fontSize : props.fontSize + 'px'
  };

  return (<button style = {buttonStyle}>{props.text}</button>);
}

export default function App(){
    return (
        <div>
            <Button text = "hi" color = "green" fontSize = {12} />
        </div>
    )
}
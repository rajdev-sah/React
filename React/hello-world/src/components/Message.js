import React, {Component} from "react"

class Message extends Component {

    constructor() {
        super()
        this.state ={
            message: 'Welcome visitor'
        }
    }
        changeMessage() {
            this.setState({
                message: 'thank you for subscribeing'
            })
        }
    
   render() {
    return(
        <div>
            <h1>{this.state.message }</h1>
            <button on onClick={ () => this.changeMessage()}>Subscribe</button>
        </div>
    ) 
   }
}

export default Message;

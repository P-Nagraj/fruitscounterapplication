import { Component} from "react";
import './index.css'

class FruitsCounter extends Component{

    state={mango:0,banana:0}

    onAddMango=()=>{
        this.setState(prevState=>({
            mango:prevState.mango+1
        }))

    }
    onAddBanana=()=>{
        this.setState(prevState=>({
            banana:prevState.banana+1
        }))
    }

    render(){

        const {mango,banana}=this.state
        return(
            <div className="app-container">
                <div className="card-container">
                    <h1 className="heading">
                        Bob ate <span>{mango}</span> mangoes <span>{banana}</span> bananas
                    </h1>
                    <div className="fruits-container">
                        <div className="mango-container">
                            <img
                                src="https://assets.ccbp.in/frontend/react-js/mango-img.png"
                                alt="mango"
                                className="image"
                            />
                            <button
                                type="button"
                                onClick={this.onAddMango}
                                className="btn"
                            >
                            Eat Mango
                            </button>
                        </div>

                         <div className="mango-container">
                            <img
                                src="https://assets.ccbp.in/frontend/react-js/banana-img.png"
                                alt="banana"
                                className="image"
                            />
                            <button
                                 type="button"
                                 onClick={this.onAddBanana}
                                 className="btn"
                             >
                            Eat Banana
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
export default FruitsCounter
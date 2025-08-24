//import {CustomElem as DraggableGraph} from "../../lib/index.js"
import {CustomElem as DraggableGraph} from "../../lib/dist/index.js"

export const TAG_NAME = import.meta.url.split("/")?.slice(3,-1)?.join("-").toLowerCase() ?? "origin"


export const CustomElem = class extends DraggableGraph {
  constructor(){
    super()
  }
  connectedCallback(){
    super.connectedCallback()
    console.log("connected callback of", TAG_NAME)
    this.initialize()
  }
  initialize(){
    this.draw()
    this.xDrag = true 
    this.yDrag = false 
    this.onAfterChanged = this.callback.bind(this)
  }
  draw(){
    const trace1 = {
      x: [0,2,4,6,8],
      y: [0,8,7,6,4],
      mode: "markers",
      marker:{size:12},
      interpolation:{type: "polyline"},
      name:"polyline",
    }
    const trace2 = {
      x: [0,2,4,6,8],
      y: [0,8,7,6,4],
      mode: "markers",
      marker:{size:12},
      interpolation: {type:"cubicspline"},
      name:"cubicspline",
    }
    const trace3 = {
      x: [0,2,4,6,8],
      y: [0,8,7,6,4],
      mode: "markers",
      marker:{size:12},
      interpolation: {type:"bspline"},
      name:"bspline",
    }
    const trace4 = {
      x: [0,2,4,6,8],
      y: [0,8,7,6,4],
      mode: "markers",
      marker:{size:12},
      interpolation:{type: "makima"},
      name: "makima",
    }
    const data = [trace1, trace2,trace3,trace4]
    const layout = {
     title: {
       text:'sample',
     },
      xaxis: {
        range: [0, 10],
        title:{
          text: "X-asix",
        }
      },
      yaxis: {
        range: [0, 10],
        title:{
          text: "Y-asix",
        }
      },
    }
    super.plot(data,layout)
  } 
  callback(data){
    const curveData = this.getCurveData()
    console.log(data)
    console.log(curveData)
  }
}

customElements.define(TAG_NAME, CustomElem)
customElements.whenDefined(TAG_NAME).then(()=>console.log("!!! defined !!!",TAG_NAME))


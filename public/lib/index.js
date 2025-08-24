import './node_modules/plotly.js-dist-min/plotly.min.js'
//import style from "./style.css" with {type: "css"}
import {bspline} from "./node_modules/sci/interpolate/bspline.js"
import {polyline}  from "./node_modules/sci/interpolate/linear.js"
import {cubicspline, cyclicCubicspline} from "./node_modules/sci/interpolate/cubicspline.js"
import {akima} from "./node_modules/sci/interpolate/akima.js"

export const TAG_NAME = "neco-draggalbegraph"

const createCSS = () => `
<style>
.js-plotly-plot .plotly,.js-plotly-plot .plotly div {
    direction:ltr;
    font-family:'Open Sans', verdana, arial, sans-serif;
    margin:0;
    padding:0;
}
.js-plotly-plot .plotly input,.js-plotly-plot .plotly button {
    font-family:'Open Sans', verdana, arial, sans-serif;
}
.js-plotly-plot .plotly input:focus,.js-plotly-plot .plotly button:focus {
    outline:none;
}
.js-plotly-plot .plotly a {
    text-decoration:none;
}
.js-plotly-plot .plotly a:hover {
    text-decoration:none;
}
.js-plotly-plot .plotly .crisp {
    shape-rendering:crispEdges;
}
.js-plotly-plot .plotly .user-select-none {
    -webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;-o-user-select:none;
    user-select:none;
}
.js-plotly-plot .plotly svg {
    overflow:hidden;
}
.js-plotly-plot .plotly svg a {
    fill:#447adb;
}
.js-plotly-plot .plotly svg a:hover {
    fill:#3c6dc5;
}
.js-plotly-plot .plotly .main-svg {
    position:absolute;
    top:0;
    left:0;
    pointer-events:none;
}
.js-plotly-plot .plotly .main-svg .draglayer {
    pointer-events:all;
}
.js-plotly-plot .plotly .cursor-default {
    cursor:default;
}
.js-plotly-plot .plotly .cursor-pointer {
    cursor:pointer;
}
.js-plotly-plot .plotly .cursor-crosshair {
    cursor:crosshair;
}
.js-plotly-plot .plotly .cursor-move {
    cursor:move;
}
.js-plotly-plot .plotly .cursor-col-resize {
    cursor:col-resize;
}
.js-plotly-plot .plotly .cursor-row-resize {
    cursor:row-resize;
}
.js-plotly-plot .plotly .cursor-ns-resize {
    cursor:ns-resize;
}
.js-plotly-plot .plotly .cursor-ew-resize {
    cursor:ew-resize;
}
.js-plotly-plot .plotly .cursor-sw-resize {
    cursor:sw-resize;
}
.js-plotly-plot .plotly .cursor-s-resize {
    cursor:s-resize;
}
.js-plotly-plot .plotly .cursor-se-resize {
    cursor:se-resize;
}
.js-plotly-plot .plotly .cursor-w-resize {
    cursor:w-resize;
}
.js-plotly-plot .plotly .cursor-e-resize {
    cursor:e-resize;
}
.js-plotly-plot .plotly .cursor-nw-resize {
    cursor:nw-resize;
}
.js-plotly-plot .plotly .cursor-n-resize {
    cursor:n-resize;
}
.js-plotly-plot .plotly .cursor-ne-resize {
    cursor:ne-resize;
}
.js-plotly-plot .plotly .cursor-grab {
    cursor:-webkit-grab;
    cursor:grab;
}
.js-plotly-plot .plotly .modebar {
    position:absolute;
    top:2px;
    right:2px;
}
.js-plotly-plot .plotly .ease-bg {
    -webkit-transition:background-color 0.3s ease 0s;-moz-transition:background-color 0.3s ease 0s;-ms-transition:background-color 0.3s ease 0s;-o-transition:background-color 0.3s ease 0s;
    transition:background-color 0.3s ease 0s;
}
.js-plotly-plot .plotly .modebar--hover>:not(.watermark) {
    opacity:0;-webkit-transition:opacity 0.3s ease 0s;-moz-transition:opacity 0.3s ease 0s;-ms-transition:opacity 0.3s ease 0s;-o-transition:opacity 0.3s ease 0s;
    transition:opacity 0.3s ease 0s;
}
.js-plotly-plot .plotly:hover .modebar--hover .modebar-group {
    opacity:1;
}
.js-plotly-plot .plotly .modebar-group {
    float:left;
    display:inline-block;
    box-sizing:border-box;
    padding-left:8px;
    position:relative;
    vertical-align:middle;
    white-space:nowrap;
}
.js-plotly-plot .plotly .modebar-btn {
    position:relative;
    font-size:16px;
    padding:3px 4px;
    height:22px;
    cursor:pointer;
    line-height:normal;
    box-sizing:border-box;
}
.js-plotly-plot .plotly .modebar-btn svg {
    position:relative;
    top:2px;
}
.js-plotly-plot .plotly .modebar.vertical {
    display:flex;
    flex-direction:column;
    flex-wrap:wrap;
    align-content:flex-end;
    max-height:100%;
}
.js-plotly-plot .plotly .modebar.vertical svg {
    top:-1px;
}
.js-plotly-plot .plotly .modebar.vertical .modebar-group {
    display:block;
    float:none;
    padding-left:0px;
    padding-bottom:8px;
}
.js-plotly-plot .plotly .modebar.vertical .modebar-group .modebar-btn {
    display:block;
    text-align:center;
}
.js-plotly-plot .plotly [data-title]:before,.js-plotly-plot .plotly [data-title]:after {
    position:absolute;-webkit-transform:translate3d(0, 0, 0);-moz-transform:translate3d(0, 0, 0);-ms-transform:translate3d(0, 0, 0);-o-transform:translate3d(0, 0, 0);transform:translate3d(0, 0, 0);display:none;
    opacity:0;
    z-index:1001;
    pointer-events:none;
    top:110%;right:50%;
}
.js-plotly-plot .plotly [data-title]:hover:before,.js-plotly-plot .plotly [data-title]:hover:after {
    display:block;
    opacity:1;
}
.js-plotly-plot .plotly [data-title]:before {
    content:'';position:absolute;
    background:transparent;
    border:6px solid transparent;
    z-index:1002;
    margin-top:-12px;
    border-bottom-color:#69738a;
    margin-right:-6px;
}
.js-plotly-plot .plotly [data-title]:after {
    content:attr(data-title);background:#69738a;
    color:white;
    padding:8px 10px;
    font-size:12px;
    line-height:12px;
    white-space:nowrap;
    margin-right:-18px;
    border-radius:2px;
}
.js-plotly-plot .plotly .vertical [data-title]:before,.js-plotly-plot .plotly .vertical [data-title]:after {
    top:0%;right:200%;
}
.js-plotly-plot .plotly .vertical [data-title]:before {
    border:6px solid transparent;
    border-left-color:#69738a;
    margin-top:8px;
    margin-right:-30px;
}
.js-plotly-plot .plotly .select-outline {
    fill:none;
    stroke-width:1;
    shape-rendering:crispEdges;
}
.js-plotly-plot .plotly .select-outline-1 {
    stroke:white;
}
.js-plotly-plot .plotly .select-outline-2 {
    stroke:black;
    stroke-dasharray:2px 2px;
}
.plotly-notifier {
    font-family:'Open Sans', verdana, arial, sans-serif;
    position:fixed;
    top:50px;
    right:20px;
    z-index:10000;
    font-size:10pt;
    max-width:180px;
}
.plotly-notifier p {
    margin:0;
}
.plotly-notifier .notifier-note {
    min-width:180px;
    max-width:250px;
    border:1px solid #fff;
    z-index:3000;
    margin:0;
    background-color:#8c97af;
    background-color:rgba(140,151,175,0.9);color:#fff;
    padding:10px;
    overflow-wrap:break-word;
    word-wrap:break-word;-ms-hyphens:auto;-webkit-hyphens:auto;
    hyphens:auto;
}
.plotly-notifier .notifier-close {
    color:#fff;
    opacity:0.8;
    float:right;
    padding:0 5px;
    background:none;
    border:none;
    font-size:20px;
    font-weight:bold;
    line-height:20px;
}
.plotly-notifier .notifier-close:hover {
    color:#444;
    text-decoration:none;
    cursor:pointer
}

</style>
`

const createHTML = (params) => `
<style>
:host {
  display: grid;
  grid-template-rows: minmax(0,1fr)
  grid-template-columns: minmax(0,1fr)
}
#plotly{
  grid-row: 1/2;
  grid-column: 1/2;
  height: 100%;
  width: 100%;
}
</style>
<div id="plotly"></div>
`


export const CustomElem = class extends HTMLElement {
  constructor(){
    super()
    this.shadow
    this.plotly
    this.config
    this.data = []
    this.curveData = []
    this.callbackFunction = null
    this.traceIndex = null    //trace index
    this.hoverIndex = null    // マウスが乗っている点
    this.draggingIndex = null // ドラッグ中の点
    this.xDirectionalDrag = true
    this.yDirectionalDrag = true
    this.interpolationList = [
      "bspline","polyline","cubicspline", "cyclicCubicspline", "akima", "makima"
    ]
  }
  connectedCallback() {
    const shadow = this.attachShadow({mode: 'open'})
    this.shadow=shadow
    const HTML =  createCSS() + createHTML()
    shadow.setHTMLUnsafe(HTML)
//    shadow.adoptedStyleSheets = [style]

    const divElem = shadow.querySelector("div")
    const data = []
    const layout = {
      dragmode: false,
      autosize: true,
      title: '',
      xaxis: {
        autorange: false,
        type: 'linear'
      },
      yaxis: {
        autorange: false,
        type: 'linear'
      },
      margin: {
        l: 30,
        r: 10,
        b: 30,
        t: 20,
        pad:0,
      },
    }
    const config = {
      editable: true,
      scrollZoom: false,
      doubleClick: false,
      displayModeBar: false,
      showLink: false,
      displaylogo: false,
      responsive: true,
      modeBarButtonsToRemove: ['sendDataToCloud'],
      displayModeBar: false,
    }
    Plotly.newPlot(divElem,data,layout,config)

    this.plotly=divElem
    this.config = config


    // マウスがどの点にいるか記録
    this.plotly.on("plotly_hover"  , this.#plotly_hover.bind(this))
    this.plotly.on("plotly_unhover", this.#plotly_unhover.bind(this))

    // マウスダウンでドラッグ開始
    document.addEventListener("mousedown", this.#mousedown.bind(this))

    // ドラッグ中は document 全体でマウス移動を監視
    document.addEventListener("mousemove", this.#mousemove.bind(this)) 

    // マウスアップでドラッグ終了
    document.addEventListener("mouseup", this.#mouseup.bind(this)) 
  }
  #plotly_hover(data){
    if (data.points.length > 0) {
      this.traceIndex = data.points[0].fullData.index
      this.hoverIndex = data.points[0].pointIndex
    }
  }
  #plotly_unhover(){
    this.traceIndex = null
    this.hoverIndex = null
  }
  #mousedown() {
    if(this.hoverIndex !== null && this.traceIndex<this.data.length) {
      this.draggingIndex = this.hoverIndex
      this.draggingTraceIndex = this.traceIndex
    }
  }
  #mousemove(evt) {
    if (this.draggingIndex !== null) {
      const xaxis = this.plotly._fullLayout.xaxis;
      const yaxis = this.plotly._fullLayout.yaxis;

      const l = this.plotly._fullLayout.margin.l;
      const t = this.plotly._fullLayout.margin.t;

      // ★ clientX, clientY を使って座標変換
      const rect = this.plotly.getBoundingClientRect();
      const px = evt.clientX - rect.left - l;
      const py = evt.clientY - rect.top - t;

      let newX = xaxis.p2d(px);
      let newY = yaxis.p2d(py);
      
     
      const x = this.plotly.data[this.draggingTraceIndex].x
      const y = this.plotly.data[this.draggingTraceIndex].y

      if(this.draggingIndex>0){
        const xl = x[this.draggingIndex-1];
        newX =Math.max(xl, newX)
      }
      if(this.draggingIndex<x.length-1){
        const xr = x[this.draggingIndex+1];
        newX =Math.min(xr, newX)
      }
      

      if(this.xDirectionalDrag){
        x[this.draggingIndex] = newX
      }
      if(this.yDirectionalDrag){
        y[this.draggingIndex] = newY
      }

      const name = this.data[this.draggingTraceIndex]?.name
      const interpType = this.data[this.draggingTraceIndex]?.interpolation?.type

      const {f,df,F, curve} = this.makeCurveTrace(x, y, name,interpType)
      const curveIndex = this.draggingTraceIndex + this.data.length
      Plotly.restyle(this.plotly, { x: [x,curve.x], y: [y,curve.y] }, [this.draggingTraceIndex,curveIndex])

      const obj = {
        x: newX,
        y: newY,
        traceIndex: this.draggingTraceIndex, 
        pointIndex: this.draggingIndex, 
        f: f,
        df: df,
        F: F
      }
      
     this.updateCurve(this.draggingTraceIndex,x, y, f,df,F,curve)
     if(typeof this.callbackFunction ==="function"){
        this.callbackFunction(obj)
      }
    }
  }
  #mouseup() {
    this.draggingIndex      = null
    this.draggingTraceIndex = null
  }
  set xDrag(flag){
    this.xDirectionalDrag = flag
  }
  set yDrag(flag){
    this.yDirectionalDrag = flag
  }
  updateCurve(draggingTraceIndex,x,y, f,df,F,curve){
    this.curveData[draggingTraceIndex].x = x
    this.curveData[draggingTraceIndex].y = y 
    this.curveData[draggingTraceIndex].f = f
    this.curveData[draggingTraceIndex].df = df
    this.curveData[draggingTraceIndex].F = F
    this.curveData[draggingTraceIndex].curve = curve
  }
  set onAfterChanged(callback){
    this.callbackFunction = callback
  }
  getData(){
    return this.plotly.data
  }
  getCurveData(){
    return this.curveData
  }
  react(data, layout){
    const divElem = this.plotly
    Plotly.react(divElem, data,layout)
  }
  relayout(layout){
    const divElem = this.plotly
    Plotly.relayout(divElem, layout)
  }
  restyle(update, list){
    const divElem = this.plotly
    Plotly.relayout(divElem, update,list)
  }
  update(data,layout, list){
    const divElem = this.plotly
    Plotly.update(divElem, data,layout,list)
  }
  deleteTraces(list){
    const divElem = this.plotly
    Plotly.deleteTraces(divElem, list)
  }
  addTraces(traces, number){
    const divElem = this.plotly
    Plotly.addTraces(divElem, traces, number)
  }
  plot(data, layout, config){
    this.data = data
    const divElem = this.plotly
    const originalLayout = this.plotly.layout
    const originalConfig = this.config

    const curveObjs = data.map(v=>this.interpolate(v))
    this.curveData = curveObjs
    const curveTraces = curveObjs.map(v=>v.curve)
    const newData   = [...data, ...curveTraces]
    const newLayout = { ...originalLayout, ...layout }

    if(config){
      const newConfig = { ...originalConfig, ...config }
      Plotly.newPlot(divElem, newData, newLayout, config)
    }
    else{
      Plotly.react(divElem, newData, newLayout)
    }
  }
  interpolate(trace){
    const interpTypetype = trace.interpolation?.type
    const x = trace.x
    const y = trace.y
    const name = trace.name ?? ""
    const obj = this.makeCurveTrace(x, y, name , interpTypetype)
    return obj
  }
  makeCurveTrace(x, y, name,interpType){
    if(!this.interpolationList.includes(interpType)){
      return Object({f:null, df:null, F:null,curve:{}})
    }

    let Fobj 
    switch(interpType){
      case "bspline":{
        const fTmp = bspline(x, y)
        const f = (x0) => fTmp(x0, 0)
        const df = (x0) => fTmp(x0, 1)
        const F = null
        Fobj = {f, df,F}
        break
      }
      case "polyline":{
        Fobj = polyline(x, y)
        break
      }
      case "cubicspline":{
        Fobj = cubicspline(x, y)
        break
      }
      case  "cyclicCubicspline":{
        Fobj = cyclicCubicspline(x, y)
        break
      }
      case  "akima":{
        Fobj = akima(x, y,"akima")
        break
      }
      case "makima":{
        Fobj = akima(x, y,"makima")
        break
      }
    }
    const f = Fobj.f
    const df = Fobj.df
    const F = Fobj.F
    const N = 100
    const xmin = x[0]
    const xmax = x.at(-1)
    const nx = [...Array(N+1)].map((v,i)=>(xmax-xmin)/N*i+xmin)
    const ny = nx.map(v=>f(v))
    const curveName = name + "-curve"
    const curve = {
      x: nx,
      y: ny,
      mode: "lines",
      type: "scatter",
      name: curveName ,
    }
    return {x, y,f,df,F, curve}
  }
}



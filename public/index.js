/* layout */
import {TAG_NAME as page} from "./layout/page/index.js"
import {TAG_NAME as main} from "./layout/main/index.js"

/* components */
import {TAG_NAME as graph} from "./components/graph/index.js"

export const TAG_NAME = import.meta.url.split("/")?.slice(3,-1)?.join("-").toLowerCase() ?? "origin"

const createHTML = () => /*html*/`
<${page}>
  <${main} name=main >
    <${graph}></${graph}>
  </${main}>
</${page}>
`

export const CustomElem = class extends HTMLElement {
  constructor(){
    super()
  }
  connectedCallback() {
    console.log("connected callback of", TAG_NAME)
    const shadow = this.attachShadow({mode: 'open'});
    const HTML = createHTML()
    shadow.setHTMLUnsafe(HTML)
  }
}

customElements.define(TAG_NAME, CustomElem)
customElements.whenDefined(TAG_NAME).then(()=>console.log("!!! defined !!!",TAG_NAME))

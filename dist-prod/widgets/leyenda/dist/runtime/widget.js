System.register(["jimu-core","jimu-arcgis","jimu-ui"],(function(e,t){var n={},i={},r={};return{setters:[function(e){n.BaseVersionManager=e.BaseVersionManager,n.DataSourceComponent=e.DataSourceComponent,n.DataSourceTypes=e.DataSourceTypes,n.React=e.React,n.ReactResizeDetector=e.ReactResizeDetector,n.css=e.css,n.jsx=e.jsx},function(e){i.JimuMapViewComponent=e.JimuMapViewComponent,i.loadArcGISJSAPIModules=e.loadArcGISJSAPIModules},function(e){r.FillType=e.FillType,r.WidgetPlaceholder=e.WidgetPlaceholder,r.styleUtils=e.styleUtils}],execute:function(){e((()=>{var e={218:(e,t,n)=>{"use strict";n.d(t,{A:()=>s});var i=n(601),r=n.n(i),o=n(314),a=n.n(o)()(r());a.push([e.id,".custom-legend-container{font-size:12px;line-height:1.2;transition:box-shadow .2s ease}.custom-legend-container:hover{box-shadow:inset 0 1px 3px rgba(0, 0, 0, 0.08)}.custom-legend-container .esri-legend__layer{margin-top:0px !important;margin-bottom:0px !important;padding-bottom:2px !important}.custom-legend-container .esri-legend__service{margin-top:6px !important;margin-right:0px !important;margin-left:0px !important;padding-left:6px !important;padding-bottom:0px !important;padding-top:0px !important}.custom-legend-container .esri-legend__group-layer{margin:0px !important;padding:0px !important}.custom-legend-container .esri-legend__layer-caption{margin-top:0px !important;padding:0 !important;background:transparent !important}.custom-legend-container .esri-legend__layer-body{margin:0 !important;padding:0 0 0 4px !important}.custom-legend-container .esri-legend__symbol{margin:0 !important;padding:0 !important}.custom-legend-container .esri-legend__layer-table{margin:0 !important}.custom-legend-container .esri-legend__layer-row{margin:0 !important;padding:0 !important}.custom-legend-container .esri-legend__label{margin:0 !important;padding:0 !important}.custom-legend-container::-webkit-scrollbar{width:6px}.custom-legend-container::-webkit-scrollbar-track{background:transparent}.custom-legend-container::-webkit-scrollbar-thumb{background:#c1c1c1;border-radius:10px}.custom-legend-container::-webkit-scrollbar-thumb:hover{background:#9e9e9e}",""]);const s=a},314:e=>{"use strict";e.exports=function(e){var t=[];return t.toString=function(){return this.map((function(t){var n="",i=void 0!==t[5];return t[4]&&(n+="@supports (".concat(t[4],") {")),t[2]&&(n+="@media ".concat(t[2]," {")),i&&(n+="@layer".concat(t[5].length>0?" ".concat(t[5]):""," {")),n+=e(t),i&&(n+="}"),t[2]&&(n+="}"),t[4]&&(n+="}"),n})).join("")},t.i=function(e,n,i,r,o){"string"==typeof e&&(e=[[null,e,void 0]]);var a={};if(i)for(var s=0;s<this.length;s++){var c=this[s][0];null!=c&&(a[c]=!0)}for(var l=0;l<e.length;l++){var d=[].concat(e[l]);i&&a[d[0]]||(void 0!==o&&(void 0===d[5]||(d[1]="@layer".concat(d[5].length>0?" ".concat(d[5]):""," {").concat(d[1],"}")),d[5]=o),n&&(d[2]?(d[1]="@media ".concat(d[2]," {").concat(d[1],"}"),d[2]=n):d[2]=n),r&&(d[4]?(d[1]="@supports (".concat(d[4],") {").concat(d[1],"}"),d[4]=r):d[4]="".concat(r)),t.push(d))}},t}},601:e=>{"use strict";e.exports=function(e){return e[1]}},72:e=>{"use strict";var t=[];function n(e){for(var n=-1,i=0;i<t.length;i++)if(t[i].identifier===e){n=i;break}return n}function i(e,i){for(var o={},a=[],s=0;s<e.length;s++){var c=e[s],l=i.base?c[0]+i.base:c[0],d=o[l]||0,p="".concat(l," ").concat(d);o[l]=d+1;var u=n(p),g={css:c[1],media:c[2],sourceMap:c[3],supports:c[4],layer:c[5]};if(-1!==u)t[u].references++,t[u].updater(g);else{var h=r(g,i);i.byIndex=s,t.splice(s,0,{identifier:p,updater:h,references:1})}a.push(p)}return a}function r(e,t){var n=t.domAPI(t);n.update(e);return function(t){if(t){if(t.css===e.css&&t.media===e.media&&t.sourceMap===e.sourceMap&&t.supports===e.supports&&t.layer===e.layer)return;n.update(e=t)}else n.remove()}}e.exports=function(e,r){var o=i(e=e||[],r=r||{});return function(e){e=e||[];for(var a=0;a<o.length;a++){var s=n(o[a]);t[s].references--}for(var c=i(e,r),l=0;l<o.length;l++){var d=n(o[l]);0===t[d].references&&(t[d].updater(),t.splice(d,1))}o=c}}},659:e=>{"use strict";var t={};e.exports=function(e,n){var i=function(e){if(void 0===t[e]){var n=document.querySelector(e);if(window.HTMLIFrameElement&&n instanceof window.HTMLIFrameElement)try{n=n.contentDocument.head}catch(e){n=null}t[e]=n}return t[e]}(e);if(!i)throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");i.appendChild(n)}},540:e=>{"use strict";e.exports=function(e){var t=document.createElement("style");return e.setAttributes(t,e.attributes),e.insert(t,e.options),t}},56:(e,t,n)=>{"use strict";e.exports=function(e){var t=n.nc;t&&e.setAttribute("nonce",t)}},825:e=>{"use strict";e.exports=function(e){if("undefined"==typeof document)return{update:function(){},remove:function(){}};var t=e.insertStyleElement(e);return{update:function(n){!function(e,t,n){var i="";n.supports&&(i+="@supports (".concat(n.supports,") {")),n.media&&(i+="@media ".concat(n.media," {"));var r=void 0!==n.layer;r&&(i+="@layer".concat(n.layer.length>0?" ".concat(n.layer):""," {")),i+=n.css,r&&(i+="}"),n.media&&(i+="}"),n.supports&&(i+="}");var o=n.sourceMap;o&&"undefined"!=typeof btoa&&(i+="\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(o))))," */")),t.styleTagTransform(i,e,t.options)}(t,e,n)},remove:function(){!function(e){if(null===e.parentNode)return!1;e.parentNode.removeChild(e)}(t)}}}},113:e=>{"use strict";e.exports=function(e,t){if(t.styleSheet)t.styleSheet.cssText=e;else{for(;t.firstChild;)t.removeChild(t.firstChild);t.appendChild(document.createTextNode(e))}}},184:e=>{e.exports='<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"><path fill="#000" fill-rule="evenodd" d="M3 5 1.5 2 0 5zm16.318-2c.377 0 .682.224.682.5s-.305.5-.682.5H5.682C5.305 4 5 3.776 5 3.5s.305-.5.682-.5zM20 9.5c0-.276-.305-.5-.682-.5H5.682C5.305 9 5 9.224 5 9.5s.305.5.682.5h13.636c.377 0 .682-.224.682-.5m0 6c0-.276-.305-.5-.682-.5H5.682c-.377 0-.682.224-.682.5s.305.5.682.5h13.636c.377 0 .682-.224.682-.5m-17 0a1.5 1.5 0 1 0-3 0 1.5 1.5 0 0 0 3 0M3 8v3H0V8z" clip-rule="evenodd"></path></svg>'},686:e=>{"use strict";e.exports=i},244:e=>{"use strict";e.exports=n},321:e=>{"use strict";e.exports=r}},t={};function o(n){var i=t[n];if(void 0!==i)return i.exports;var r=t[n]={id:n,exports:{}};return e[n](r,r.exports,o),r.exports}o.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return o.d(t,{a:t}),t},o.d=(e,t)=>{for(var n in t)o.o(t,n)&&!o.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},o.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),o.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},o.p="",o.nc=void 0;var a={};return o.p=window.jimuConfig.baseUrl,(()=>{"use strict";o.r(a),o.d(a,{LoadStatus:()=>M,__set_webpack_public_path__:()=>j,default:()=>R});var e,t=o(244),n=o(686),i=o(321);function r(e,n){var r,o,a,s,c,l,d;const p=i.styleUtils.toCSSStyle({background:n.background});delete p.backgroundColor;const u=n.fontColor||(null===(a=null===(o=null===(r=e.arcgis.widgets.legend.variants)||void 0===r?void 0:r.default)||void 0===o?void 0:o.root)||void 0===a?void 0:a.color),g=(null===(s=n.background)||void 0===s?void 0:s.color)||e.sys.color.surface.paper,h=e.sys.color.surface.paper;return t.css`
    overflow: auto;
    .widget-legend {
      width: 100%;
      height: 100%;
      min-height: 32px;
      /*background-color: ${null===(d=null===(l=null===(c=e.arcgis.widgets.legend.variants)||void 0===c?void 0:c.card)||void 0===l?void 0:l.root)||void 0===d?void 0:d.bg};*/
      background-color: ${g};
      position: relative;
      ${p}
      --calcite-color-text-2: ${u};

      .esri-legend {
        background-color: transparent;
        color: ${u};
        height: 100%;
        .esri-legend--card {
          .esri-legend--card__carousel {
            height: 100%;
            width: 100%;
            max-height: unset;
          }
        }
      }

      .esri-legend.esri-widget.esri-widget--panel {
        .esri-legend__layer {
          overflow-x: hidden;
        }
      }

      .esri-legend--card {
        background-color: transparent;
        color: ${u};
        height: 100%;
      }

      .esri-legend--card.esri-legend--stacked{
      /*
        position: absolute;
        height: 100%;
        width: 100%;
      */
        flex-direction: column;
        justify-content: space-between;
      }

      .esri-legend--card__section {
        width: 100%;
        height: unset;
        margin-bottom: 32px;
      }

      .esri-legend--card__carousel-indicator-container {
        order: 1;
        color: ${u};
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        width: 100%;
      }

      .esri-legend--card__service-caption-container {
        color: ${u};
      }

      .esri-legend--card.esri-widget{
        background-color: ${h};
      }

      /* .esri-legend {
        background-color: ${e.ref.palette.neutral[200]};
        color: ${e.ref.palette.black}
      }

      .esri-widget__heading {
        color: ${e.ref.palette.black};
      }

      .esri-legend--card.esri-widget{
        background-color: ${e.ref.palette.neutral[400]};
        color: ${e.ref.palette.black}
      }

      .esri-legend--card__section {
        width: 100%;
        background-color: ${e.ref.palette.neutral[200]};
        color: ${e.ref.palette.black}
      }

      .esri-legend--card__carousel-indicator-container {
        background-color: ${e.ref.palette.neutral[400]};
      }

      .esri-legend--card__service {
        width: 100%;
      }

      .esri-legend--card__service-caption-container {
        background-color: ${e.ref.palette.neutral[400]};
        color: ${e.ref.palette.black};
      } */

      /*
      .esri-legend--card__carousel-indicator {
        background-color: ${e.ref.palette.neutral[1200]};
      }
      */
	'.custom-legend-container .esri-legend__layer': {
  marginBottom: '4px !important'
},
'.custom-legend-container .esri-legend__layer-caption': {
  fontSize: '12px !important',
  marginBottom: '2px !important'
},
'.custom-legend-container .esri-legend__symbol': {
  marginBottom: '2px !important'
},
'.custom-legend-container .esri-legend__service': {
  marginBottom: '6px !important'
},
'.custom-legend-container .esri-legend__group-layer': {
  marginBottom: '4px !important'
},
'.custom-legend-container .esri-legend__layer-body': {
  marginLeft: '6px !important'
}


    }
  `}!function(e){e.ShowVisible="show-visible",e.ShowWithinExtent="show-within-extent",e.ShowAll="show-all"}(e||(e={}));const s="Capas y Simbologia";var c=o(184),l=o.n(c);class d extends t.BaseVersionManager{constructor(){super(...arguments),this.versions=[{version:"1.17.0",description:"Update respectLayerDefinitionExp option",upgrader:e=>e.set("respectLayerDefinitionExp",!1)}]}}const p=new d;var u=o(72),g=o.n(u),h=o(825),f=o.n(h),m=o(659),y=o.n(m),v=o(56),w=o.n(v),x=o(540),b=o.n(x),S=o(113),_=o.n(S),C=o(218),V={};V.styleTagTransform=_(),V.setAttributes=w(),V.insert=y().bind(null,"head"),V.domAPI=f(),V.insertStyleElement=b();g()(C.A,V);C.A&&C.A.locals&&C.A.locals;var M,k=function(e,t,n,i){return new(n||(n=Promise))((function(r,o){function a(e){try{c(i.next(e))}catch(e){o(e)}}function s(e){try{c(i.throw(e))}catch(e){o(e)}}function c(e){var t;e.done?r(e.value):(t=e.value,t instanceof n?t:new n((function(e){e(t)}))).then(a,s)}c((i=i.apply(e,t||[])).next())}))};!function(e){e.Pending="Pending",e.Fulfilled="Fulfilled",e.Rejected="Rejected"}(M||(M={}));class L extends t.React.PureComponent{constructor(i){super(i),this.legendWrapperRef=t.React.createRef(),this.legendContainerRef=t.React.createRef(),this.mapContainerRef=t.React.createRef(),this.createWebMapView=(e,t,n)=>{this.destroyView();const i={map:this.dataSource.map,container:this.mapContainerRef.current};this.mapView=new e(i),this.mapView.when((()=>{t(this.mapView)}),(e=>n(e)))},this.createSceneView=(e,t,n)=>{this.destroyView();const i={map:this.dataSource.map,container:this.mapContainerRef.current};this.sceneView=new this.SceneView(i),this.sceneView.when((()=>{t(this.sceneView)}),(e=>n(e)))},this.loadViewModules=e=>k(this,void 0,void 0,(function*(){return e.type===t.DataSourceTypes.WebMap?(this.MapView||([this.MapView]=yield(0,n.loadArcGISJSAPIModules)(["esri/views/MapView"])),this.MapView):e.type===t.DataSourceTypes.WebScene?(this.SceneView||([this.SceneView]=yield(0,n.loadArcGISJSAPIModules)(["esri/views/SceneView"])),this.SceneView):Promise.reject(new Error(null))})),this.destroyLegend=()=>{this.legend&&!this.legend.destroyed&&this.legend.destroy()},this.createLegend=e=>k(this,void 0,void 0,(function*(){var t;this.activeView=e,this.Legend||([this.Legend]=yield(0,n.loadArcGISJSAPIModules)(["esri/widgets/Legend"])),yield e.when(),this.destroyLegend(),this.legendContainerRef.current&&(this.legendContainerRef.current.innerHTML="");const i=document.createElement("div");null===(t=this.legendContainerRef.current)||void 0===t||t.appendChild(i),this.legend=new this.Legend({view:e,container:i}),this.configLegend(),setTimeout((()=>{this.addCheckboxToLegend()}),500)})),this.configLegend=()=>{if(this.legend){const t=this.props.config.showBaseMap;this.legend.style=this.calculateStyle(),this.legend.basemapLegendVisible=t,this.legend.respectLayerVisibility=!1;this.props.config.legendMode===e.ShowWithinExtent&&(this.legend.hideLayersNotInCurrentView=!0)}},this.addCheckboxToLegend=()=>{const e=this.legendContainerRef.current;if(!e||!this.activeView)return;e.querySelectorAll(".esri-legend__service").forEach((e=>{const t=e.querySelector(".esri-legend__service-label");if(!t)return;if("true"===t.dataset.hasControls)return;t.dataset.hasControls="true";const n=t.innerText.trim(),i=this.activeView.map.allLayers.find((e=>e.title===n)),r=e.querySelector(".esri-legend__layer-body, .esri-legend__layer-table"),o=document.createElement("div");o.style.display="flex",o.style.alignItems="center",o.style.gap="4px";const a=document.createElement("input");a.type="checkbox",a.checked=!i||i.visible,a.onchange=()=>{i&&(i.visible=a.checked)};const s=document.createElement("span");s.innerHTML="\u25bc",s.style.cursor="pointer",s.style.fontSize="10px",s.style.userSelect="none";let c=!0;s.onclick=e=>{e.stopPropagation(),c=!c,r&&(r.style.display=c?"":"none"),s.innerHTML=c?"\u25bc":"\u25b6"},o.appendChild(a),o.appendChild(s),t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="flex-start",t.style.gap="6px";const l=document.createElement("span");l.innerText=n,t.innerHTML="",t.appendChild(o),t.appendChild(l)}))},this.calculateStyle=()=>{let e;const t=this.currentWidth||1e5;if(this.legend)if(this.props.config.cardStyle){let n;n=this.props.config.cardLayout&&"auto"!==this.props.config.cardLayout?this.props.config.cardLayout:t<=600?"stack":"side-by-side",e={type:"card",layout:n}}else e="classic";else e="classic";return e},this.onActiveViewChange=e=>{e&&e.view?this.createLegend(e.view).then((()=>{this.setState({loadStatus:M.Fulfilled})})).catch((e=>{console.error(e)})):this.destroyLegend()},this.onDataSourceCreated=e=>{this.dataSource=e,this.createViewByDataSource(e).then((e=>this.createLegend(e))).then((()=>{this.setState({loadStatus:M.Fulfilled})})).catch((e=>{console.error(e)}))},this.onCreateDataSourceFailed=e=>{},this.onResize=({width:e,height:t})=>{if(this.currentWidth=e,this.legend&&"auto"===this.props.config.cardLayout){const e=this.calculateStyle();this.legend.style=e}},this.state={loadStatus:M.Pending,widgetKey:Math.random()}}componentWillUnmount(){this.destroyView(),this.destroyLegend()}componentDidUpdate(e,t,n){this.props.config!==e.config&&this.setState({widgetKey:Math.random()})}createViewByDataSource(e){return k(this,void 0,void 0,(function*(){return yield this.loadViewModules(e).then((()=>k(this,void 0,void 0,(function*(){return e.type===t.DataSourceTypes.WebMap?yield new Promise(((e,t)=>{this.createWebMapView(this.MapView,e,t)})):e.type===t.DataSourceTypes.WebScene?new Promise(((e,t)=>{this.createSceneView(this.SceneView,e,t)})):Promise.reject(new Error(null))}))))}))}destroyView(){this.mapView&&!this.mapView.destroyed&&this.mapView.destroy(),this.sceneView&&!this.sceneView.destroyed&&this.sceneView.destroy()}getDefaultStyleConfig(){return{useCustom:!1,background:{color:"",fillType:i.FillType.FILL},fontColor:""}}getStyleConfig(){return this.props.config.style&&this.props.config.style.useCustom?this.props.config.style:this.getDefaultStyleConfig()}render(){var e;const o=this.props.useMapWidgetIds&&this.props.useMapWidgetIds[0],a=this.props.useDataSources&&this.props.useDataSources[0];let c=null,d=null;if(o?d=(0,t.jsx)(n.JimuMapViewComponent,{useMapWidgetId:null===(e=this.props.useMapWidgetIds)||void 0===e?void 0:e[0],onActiveViewChange:this.onActiveViewChange}):a&&(d=(0,t.jsx)(t.DataSourceComponent,{useDataSource:a,onDataSourceCreated:this.onDataSourceCreated,onCreateDataSourceFailed:this.onCreateDataSourceFailed})),o||a){let e=null;this.state.loadStatus===M.Pending&&(e=(0,t.jsx)("div",{className:"jimu-secondary-loading"})),window.jimuConfig.isInBuilder&&this.configLegend(),c=(0,t.jsx)("div",{key:this.state.widgetKey,ref:this.legendWrapperRef,style:{background:"#ffffff",borderRadius:"10px",boxShadow:"0 2px 8px rgba(0,0,0,0.15)",padding:"10px",height:"100%",display:"flex",flexDirection:"column"}},e,(0,t.jsx)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"6px 8px",marginBottom:"6px",borderBottom:"1px solid #e5e5e5"}},(0,t.jsx)("div",{style:{display:"flex",alignItems:"center",gap:"6px",fontWeight:"bold",fontSize:"20px",color:"#333"}},(0,t.jsx)("span",{style:{fontSize:"25px"}},"\u{1f5fa}\ufe0f"),"Capas y Simbolog\xeda"),(0,t.jsx)("div",{style:{fontSize:"12px",color:"#888"}})),(0,t.jsx)("div",{ref:this.legendContainerRef,className:"custom-legend-container",style:{flex:1,overflowY:"auto",padding:"6px 6px 6px 4px",borderRadius:"8px",background:"#fafafa",border:"1px solid #e6e6e6",boxShadow:"inset 0 1px 2px rgba(0,0,0,0.05)"}}),(0,t.jsx)("div",{style:{position:"absolute",display:"none"},ref:this.mapContainerRef},"mapContainer"),(0,t.jsx)("div",{style:{position:"absolute",display:"none"}},d),(0,t.jsx)(t.ReactResizeDetector,{targetRef:this.legendWrapperRef,handleHeight:!0,handleWidth:!0,onResize:this.onResize}))}else this.destroyLegend(),c=(0,t.jsx)("div",{className:"widget-legend"},(0,t.jsx)(i.WidgetPlaceholder,{icon:l(),autoFlip:!0,message:this.props.intl.formatMessage({id:"_widgetLabel",defaultMessage:s}),widgetId:this.props.id}));return(0,t.jsx)("div",{css:r(this.props.theme,this.getStyleConfig()),className:"jimu-widget"},c)}}L.versionManager=p;const R=L;function j(e){o.p=e}})(),a})())}}}));
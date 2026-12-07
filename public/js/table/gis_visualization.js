"use strict";
(Array.isArray(self["webpackChunkphpmyadmin"]) ? self["webpackChunkphpmyadmin"] : (self["webpackChunkphpmyadmin"] = [])).push([["table/gis_visualization"],{

/***/ "./resources/js/table/gis_visualization.ts":
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__("jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _modules_ajax_ts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__("./resources/js/modules/ajax.ts");
/* harmony import */ var _modules_functions_escape_ts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__("./resources/js/modules/functions/escape.ts");
/* harmony import */ var ol_Feature__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__("./node_modules/ol/Feature.js");
/* harmony import */ var ol_Map__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__("./node_modules/ol/Map.js");
/* harmony import */ var ol_View__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__("./node_modules/ol/View.js");
/* harmony import */ var ol_control_Attribution__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__("./node_modules/ol/control/Attribution.js");
/* harmony import */ var ol_control_MousePosition__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__("./node_modules/ol/control/MousePosition.js");
/* harmony import */ var ol_control_Zoom__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__("./node_modules/ol/control/Zoom.js");
/* harmony import */ var ol_coordinate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__("./node_modules/ol/coordinate.js");
/* harmony import */ var ol_extent__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__("./node_modules/ol/extent.js");
/* harmony import */ var ol_format_WKT__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__("./node_modules/ol/format/WKT.js");
/* harmony import */ var ol_layer_Tile__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__("./node_modules/ol/layer/Tile.js");
/* harmony import */ var ol_layer_Vector__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__("./node_modules/ol/layer/Vector.js");
/* harmony import */ var ol_source_OSM__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__("./node_modules/ol/source/OSM.js");
/* harmony import */ var ol_source_Vector__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__("./node_modules/ol/source/Vector.js");
/* harmony import */ var ol_style_Circle__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__("./node_modules/ol/style/Circle.js");
/* harmony import */ var ol_style_Fill__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__("./node_modules/ol/style/Fill.js");
/* harmony import */ var ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__("./node_modules/ol/style/Stroke.js");
/* harmony import */ var ol_style_Style__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__("./node_modules/ol/style/Style.js");
/* harmony import */ var ol_style_Text__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__("./node_modules/ol/style/Text.js");
/* harmony import */ var ol_proj__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__("./node_modules/ol/proj.js");
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != typeof t || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
;





















/**
 * @fileoverview    functions used for visualizing GIS data
 *
 * @requires    jquery
 * @requires    jQueryUI
 */
class GisVisualization {
  constructor(target) {
    this.target = target;
  }
  /**
   * Make this visualization visible
   */
  show() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).show();
  }
  /**
   * Hide this visualization
   */
  hide() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).hide();
  }
  /**
   * Do cleanup when it is no longer needed
   */
  dispose() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).empty();
  }
}
const DEFAULT_SCALE = 1.0;
const ZOOM_FACTOR = 1.5;
class SvgVisualization extends GisVisualization {
  /**
   * @param {HTMLElement} target
   */
  constructor(target) {
    super(target);
    _defineProperty(this, "x", 0);
    _defineProperty(this, "y", 0);
    _defineProperty(this, "scale", DEFAULT_SCALE);
    _defineProperty(this, "dragX", 0);
    _defineProperty(this, "dragY", 0);
    this.svgEl = jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).find('svg').get(0);
    this.originalWidth = Number(this.svgEl.getAttribute('width'));
    this.originalHeight = Number(this.svgEl.getAttribute('height'));
    this.width = this.originalWidth;
    this.height = this.originalHeight;
    this.boundOnMouseWheel = this.onMouseWheel.bind(this);
    this.boundOnDragStart = this.onDragStart.bind(this);
    this.boundOnDrag = this.onDrag.bind(this);
    this.boundOnPlotDblClick = this.onPlotDblClick.bind(this);
    this.boundOnZoomInClick = this.onZoomInClick.bind(this);
    this.boundOnZoomWorldClick = this.onZoomWorldClick.bind(this);
    this.boundOnZoomOutClick = this.onZoomOutClick.bind(this);
    this.boundOnLeftArrowClick = this.onLeftArrowClick.bind(this);
    this.boundOnRightArrowClick = this.onRightArrowClick.bind(this);
    this.boundOnUpArrowClick = this.onUpArrowClick.bind(this);
    this.boundOnDownArrowClick = this.onDownArrowClick.bind(this);
    this.boundOnMouseMove = this.onMouseMove.bind(this);
    this.boundOnMouseLeave = this.onMouseLeave.bind(this);
    this.boundOnResize = this.onResize.bind(this);
    this.boundOnButtonDragStart = () => false;
    this.addControls();
    this.bindEvents();
  }
  /**
   * Adds controls for zooming and panning.
   */
  addControls() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).append(
    // pan arrows
    '<img class="button left_arrow" src="' + window.themeImagePath + 'west-mini.png">', '<img class="button right_arrow" src="' + window.themeImagePath + 'east-mini.png">', '<img class="button up_arrow" src="' + window.themeImagePath + 'north-mini.png">', '<img class="button down_arrow" src="' + window.themeImagePath + 'south-mini.png">',
    // zoom controls
    '<img class="button zoom_in" src="' + window.themeImagePath + 'zoom-plus-mini.png">', '<img class="button zoom_world" src="' + window.themeImagePath + 'zoom-world-mini.png">', '<img class="button zoom_out" src="' + window.themeImagePath + 'zoom-minus-mini.png">');
  }
  /**
   * Zooms and pans the visualization.
   */
  zoomAndPan() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('g', this.svgEl).first().attr('transform', 'translate(' + this.x + ', ' + this.y + ') scale(' + this.scale + ')');
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('circle.vector', this.svgEl).attr('r', 3 / this.scale).attr('stroke-width', 2 / this.scale);
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('polyline.vector', this.svgEl).attr('stroke-width', 2 / this.scale);
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('path.vector', this.svgEl).attr('stroke-width', 0.5 / this.scale);
  }
  /**
   * Resizes the GIS visualization to fit into the space available.
   */
  resize() {
    const visWidth = Math.ceil(jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).width() || jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.svgEl).width());
    const visHeight = Math.ceil(jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).height() || jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.svgEl).height());
    this.x += (visWidth - this.width) / 2;
    this.y += (visHeight - this.height) / 2;
    this.width = visWidth;
    this.height = visHeight;
    this.svgEl.setAttribute('width', String(visWidth));
    this.svgEl.setAttribute('height', String(visHeight));
    this.zoomAndPan();
  }
  reset() {
    this.scale = DEFAULT_SCALE;
    this.x = 0;
    this.y = 0;
    this.width = this.originalWidth;
    this.height = this.originalHeight;
    this.resize();
  }
  getRelativeCoords(event) {
    const position = jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).offset();
    return {
      x: event.pageX - position.left,
      y: event.pageY - position.top
    };
  }
  /**
   * @param {WheelEvent} event
   */
  onMouseWheel(event) {
    if (event.deltaY === 0) {
      return;
    }
    event.preventDefault();
    const relCoords = this.getRelativeCoords(event);
    const factor = event.deltaY > 0 ? 1 / ZOOM_FACTOR : ZOOM_FACTOR;
    // zoom
    this.scale *= factor;
    // zooming keeping the position under mouse pointer unmoved.
    this.x = relCoords.x - (relCoords.x - this.x) * factor;
    this.y = relCoords.y - (relCoords.y - this.y) * factor;
    this.zoomAndPan();
  }
  show() {
    super.show();
    this.resize();
  }
  dispose() {
    this.unbindEvents();
    super.dispose();
  }
  bindEvents() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.svgEl).on('dblclick', this.boundOnPlotDblClick).on('dragstart', this.boundOnDragStart).on('drag', this.boundOnDrag).on('mousemove', '.vector', this.boundOnMouseMove).on('mouseleave', '.vector', this.boundOnMouseLeave).draggable({
      cursor: 'move',
      // Give a fake element to be used for dragging display
      helper: () => document.createElement('div')
    });
    this.svgEl.addEventListener('wheel', this.boundOnMouseWheel, {
      passive: false
    });
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).on('dragstart', '.button', this.boundOnButtonDragStart).on('click', '.zoom_in', this.boundOnZoomInClick).on('click', '.zoom_world', this.boundOnZoomWorldClick).on('click', '.zoom_out', this.boundOnZoomOutClick).on('click', '.left_arrow', this.boundOnLeftArrowClick).on('click', '.right_arrow', this.boundOnRightArrowClick).on('click', '.up_arrow', this.boundOnUpArrowClick).on('click', '.down_arrow', this.boundOnDownArrowClick);
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(window).on('resize', this.boundOnResize);
  }
  unbindEvents() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.svgEl).off('dblclick', this.boundOnPlotDblClick).off('dragstart', this.boundOnDragStart).off('drag', this.boundOnDrag).off('mousemove', '.vector', this.boundOnMouseMove).off('mouseleave', '.vector', this.boundOnMouseLeave).draggable('destroy');
    this.svgEl.removeEventListener('wheel', this.boundOnMouseWheel);
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.target).off('dragstart', '.button', this.boundOnButtonDragStart).off('click', '.zoom_in', this.boundOnZoomInClick).off('click', '.zoom_world', this.boundOnZoomWorldClick).off('click', '.zoom_out', this.boundOnZoomOutClick).off('click', '.left_arrow', this.boundOnLeftArrowClick).off('click', '.right_arrow', this.boundOnRightArrowClick).off('click', '.up_arrow', this.boundOnUpArrowClick).off('click', '.down_arrow'), this.boundOnDownArrowClick;
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(window).off('resize', this.boundOnResize);
  }
  onDragStart(event, dd) {
    this.dragX = dd.offset.left;
    this.dragY = dd.offset.top;
  }
  onDrag(event, dd) {
    this.x += Math.round(dd.offset.left - this.dragX);
    this.dragX = dd.offset.left;
    this.y += Math.round(dd.offset.top - this.dragY);
    this.dragY = dd.offset.top;
    this.zoomAndPan();
  }
  onPlotDblClick(event) {
    this.scale *= ZOOM_FACTOR;
    // zooming in keeping the position under mouse pointer unmoved.
    const relCoords = this.getRelativeCoords(event);
    this.x = relCoords.x - (relCoords.x - this.x) * ZOOM_FACTOR;
    this.y = relCoords.y - (relCoords.y - this.y) * ZOOM_FACTOR;
    this.zoomAndPan();
  }
  onZoomInClick(event) {
    event.preventDefault();
    // zoom in
    this.scale *= ZOOM_FACTOR;
    // zooming in keeping the center unmoved.
    this.x = this.width / 2 - (this.width / 2 - this.x) * ZOOM_FACTOR;
    this.y = this.height / 2 - (this.height / 2 - this.y) * ZOOM_FACTOR;
    this.zoomAndPan();
  }
  onZoomWorldClick(event) {
    event.preventDefault();
    this.reset();
  }
  onZoomOutClick(event) {
    event.preventDefault();
    // zoom out
    this.scale /= ZOOM_FACTOR;
    // zooming out keeping the center unmoved.
    this.x = this.width / 2 - (this.width / 2 - this.x) / ZOOM_FACTOR;
    this.y = this.height / 2 - (this.height / 2 - this.y) / ZOOM_FACTOR;
    this.zoomAndPan();
  }
  onLeftArrowClick(event) {
    event.preventDefault();
    this.x += 100;
    this.zoomAndPan();
  }
  onRightArrowClick(event) {
    event.preventDefault();
    this.x -= 100;
    this.zoomAndPan();
  }
  onUpArrowClick(event) {
    event.preventDefault();
    this.y += 100;
    this.zoomAndPan();
  }
  onDownArrowClick(event) {
    event.preventDefault();
    this.y -= 100;
    this.zoomAndPan();
  }
  /**
   * Detect the mousemove event and show tooltips.
   */
  onMouseMove(event) {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('#tooltip').remove();
    const target = event.target;
    const contents = target.getAttribute('data-label');
    if (!contents) {
      return;
    }
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div id="tooltip">' + (0,_modules_functions_escape_ts__WEBPACK_IMPORTED_MODULE_2__.escapeHtml)(contents) + '</div>').css({
      top: event.pageY + 10,
      left: event.pageX + 10
    }).appendTo('body').fadeIn(200);
  }
  /**
   * Detect the mouseout event and hide tooltips.
   */
  onMouseLeave() {
    jquery__WEBPACK_IMPORTED_MODULE_0___default()('#tooltip').remove();
  }
  onResize() {
    this.resize();
  }
}
class OlVisualization extends GisVisualization {
  constructor(target, data) {
    super(target);
    _defineProperty(this, "olMap", undefined);
    this.data = data;
  }
  getFeaturesFromData(geometries) {
    let features = [];
    const addFeature = (index, data, geometry) => {
      const feature = new ol_Feature__WEBPACK_IMPORTED_MODULE_3__["default"](geometry);
      feature.set('index', index, true);
      if (data.label) {
        feature.set('label', data.label, true);
      }
      features.push(feature);
    };
    const projections = {};
    const reader = new ol_format_WKT__WEBPACK_IMPORTED_MODULE_11__["default"]();
    for (let i = 0, ii = geometries.length; i < ii; ++i) {
      var _data$srid;
      const data = geometries[i];
      const dataProjection = 'EPSG:' + ((_data$srid = data.srid) !== null && _data$srid !== void 0 ? _data$srid : 4326);
      if (!(dataProjection in projections)) {
        projections[dataProjection] = (0,ol_proj__WEBPACK_IMPORTED_MODULE_21__.get)(dataProjection);
      }
      // Skip features which use an unknown projection
      if (!projections[dataProjection]) {
        continue;
      }
      const geometry = reader.readGeometry(data.wkt, {
        dataProjection,
        featureProjection: 'EPSG:3857'
      });
      if (geometry.getType() === 'GeometryCollection') {
        const geometries = geometry.getGeometriesArrayRecursive();
        geometries.forEach(geometry => {
          addFeature(i, data, geometry);
        });
      } else {
        addFeature(i, data, geometry);
      }
    }
    return features;
  }
  drawOpenLayers() {
    if (!document.querySelector('script[src*="js/vendor/openlayers/openlayers.js"]')) {
      return undefined;
    }
    const olCss = 'js/vendor/openlayers/openlayers.css';
    if (!document.querySelector('link[rel="stylesheet"][href="' + olCss + '"]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.type = 'text/css';
      link.href = olCss;
      document.head.appendChild(link);
    }
    const styleFactory = {
      Point: color => new ol_style_Style__WEBPACK_IMPORTED_MODULE_19__["default"]({
        image: new ol_style_Circle__WEBPACK_IMPORTED_MODULE_16__["default"]({
          radius: 3,
          fill: new ol_style_Fill__WEBPACK_IMPORTED_MODULE_17__["default"]({
            color: 'white'
          }),
          stroke: new ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__["default"]({
            width: 2,
            color
          })
        }),
        text: new ol_style_Text__WEBPACK_IMPORTED_MODULE_20__["default"]({
          stroke: new ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__["default"]({
            width: 2,
            color: 'white'
          })
        })
      }),
      LineString: color => new ol_style_Style__WEBPACK_IMPORTED_MODULE_19__["default"]({
        stroke: new ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__["default"]({
          width: 2,
          color: color
        }),
        text: new ol_style_Text__WEBPACK_IMPORTED_MODULE_20__["default"]({
          stroke: new ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__["default"]({
            width: 2,
            color: 'white'
          })
        })
      }),
      Polygon: color => new ol_style_Style__WEBPACK_IMPORTED_MODULE_19__["default"]({
        fill: new ol_style_Fill__WEBPACK_IMPORTED_MODULE_17__["default"]({
          color: [...color, 0.8]
        }),
        stroke: new ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__["default"]({
          width: .5,
          color: 'black'
        }),
        text: new ol_style_Text__WEBPACK_IMPORTED_MODULE_20__["default"]({
          stroke: new ol_style_Stroke__WEBPACK_IMPORTED_MODULE_18__["default"]({
            width: 2,
            color: 'white'
          })
        })
      })
    };
    const vectorSource = new ol_source_Vector__WEBPACK_IMPORTED_MODULE_15__["default"]({
      features: this.getFeaturesFromData(this.data.geometries)
    });
    let currentFeatureIndex;
    const colors = this.data.colors;
    const cache = {};
    const vectorLayer = new ol_layer_Vector__WEBPACK_IMPORTED_MODULE_13__["default"]({
      source: vectorSource,
      style: function (feature) {
        const index = feature.get('index');
        const type = feature.getGeometry().getType().replace('Multi', '');
        const selected = index === currentFeatureIndex;
        const key = type + (selected ? '+' : '-') + index % colors.length;
        let style = cache[key];
        if (!style) {
          let color = colors[index % colors.length];
          if (selected) {
            color = color.map(c => c * 1.2);
          }
          style = styleFactory[type](color);
          cache[key] = style;
        }
        style.getText().setText(feature.get('label'));
        return style;
      }
    });
    const map = new ol_Map__WEBPACK_IMPORTED_MODULE_4__["default"]({
      target: this.target,
      layers: [new ol_layer_Tile__WEBPACK_IMPORTED_MODULE_12__["default"]({
        source: new ol_source_OSM__WEBPACK_IMPORTED_MODULE_14__["default"]()
      }), vectorLayer],
      view: new ol_View__WEBPACK_IMPORTED_MODULE_5__["default"]({
        center: [0, 0],
        zoom: 4
      }),
      controls: [new ol_control_MousePosition__WEBPACK_IMPORTED_MODULE_7__["default"]({
        coordinateFormat: (0,ol_coordinate__WEBPACK_IMPORTED_MODULE_9__.createStringXY)(4),
        projection: 'EPSG:4326'
      }), new ol_control_Zoom__WEBPACK_IMPORTED_MODULE_8__["default"](), new ol_control_Attribution__WEBPACK_IMPORTED_MODULE_6__["default"]()]
    });
    map.on('pointermove', evt => {
      var _map$forEachFeatureAt;
      const newFeatureIndex = (_map$forEachFeatureAt = map.forEachFeatureAtPixel(evt.pixel, f => f)) === null || _map$forEachFeatureAt === void 0 ? void 0 : _map$forEachFeatureAt.get('index');
      if (newFeatureIndex !== currentFeatureIndex) {
        currentFeatureIndex = newFeatureIndex;
        vectorLayer.changed();
      }
    });
    const extent = vectorSource.getExtent();
    if (!(0,ol_extent__WEBPACK_IMPORTED_MODULE_10__.isEmpty)(extent)) {
      map.getView().fit(extent, {
        padding: [20, 20, 20, 20]
      });
    }
    return map;
  }
  show() {
    super.show();
    if (this.olMap) {
      this.olMap.updateSize();
    } else {
      this.olMap = this.drawOpenLayers();
    }
  }
  dispose() {
    if (this.olMap) {
      // Removes ol.Map's resize listener from window
      this.olMap.setTarget(null);
      this.olMap = undefined;
    }
    super.dispose();
  }
}
class GisVisualizationController {
  constructor(olData) {
    _defineProperty(this, "svgVis", undefined);
    _defineProperty(this, "olVis", undefined);
    this.boundOnChoiceChange = this.onChoiceChange.bind(this);
    this.olData = olData;
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).on('click', '#useOsmAsBaseLayerSwitch', this.boundOnChoiceChange);
    if (!document.querySelector('script[src*="js/vendor/openlayers/openlayers.js"]')) {
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('#useOsmAsBaseLayerSwitch, #useOsmAsBaseLayerSwitchLabel').hide();
      jquery__WEBPACK_IMPORTED_MODULE_0___default()('#useOsmAsBaseLayerSwitch').prop('checked', false);
    }
    this.selectVisualization();
  }
  onChoiceChange() {
    this.selectVisualization();
  }
  /**
   * Initially loads either SVG or OSM visualization based on the choice.
   */
  selectVisualization() {
    const showOl = jquery__WEBPACK_IMPORTED_MODULE_0___default()('#useOsmAsBaseLayerSwitch').prop('checked') === true;
    const oldVis = showOl ? this.svgVis : this.olVis;
    oldVis === null || oldVis === void 0 || oldVis.hide();
    let newVis;
    if (showOl) {
      if (!this.olVis) {
        this.olVis = new OlVisualization(jquery__WEBPACK_IMPORTED_MODULE_0___default()('#visualization-placeholder > .visualization-target-ol').get(0), this.olData);
      }
      newVis = this.olVis;
    } else {
      if (!this.svgVis) {
        this.svgVis = new SvgVisualization(jquery__WEBPACK_IMPORTED_MODULE_0___default()('#visualization-placeholder > .visualization-target-svg').get(0));
      }
      newVis = this.svgVis;
    }
    newVis.show();
  }
  /**
   * Cleanup events when no longer needed
   */
  dispose() {
    var _this$svgVis, _this$olVis;
    jquery__WEBPACK_IMPORTED_MODULE_0___default()(document).off('click', '#useOsmAsBaseLayerSwitch');
    (_this$svgVis = this.svgVis) === null || _this$svgVis === void 0 || _this$svgVis.dispose();
    (_this$olVis = this.olVis) === null || _this$olVis === void 0 || _this$olVis.dispose();
  }
}
window.GisVisualizationController = GisVisualizationController;
let visualizationController;
/**
 * Ajax handlers for GIS visualization page
 *
 * Actions Ajaxified here:
 * Create visualization for the gis data
 */
/**
 * Unbind all event handlers before tearing down a page
 */
_modules_ajax_ts__WEBPACK_IMPORTED_MODULE_1__.AJAX.registerTeardown('table/gis_visualization.js', function () {
  if (visualizationController) {
    visualizationController.dispose();
    visualizationController = undefined;
  }
});
_modules_ajax_ts__WEBPACK_IMPORTED_MODULE_1__.AJAX.registerOnload('table/gis_visualization.js', function () {
  // If we are in GIS visualization, initialize it
  if (jquery__WEBPACK_IMPORTED_MODULE_0___default()('#gis_div').length > 0) {
    visualizationController = new GisVisualizationController(JSON.parse(jquery__WEBPACK_IMPORTED_MODULE_0___default()('#visualization-placeholder').attr('data-ol-data')));
  }
});

/***/ }),

/***/ "jquery":
/***/ (function(module) {

module.exports = jQuery;

/***/ }),

/***/ "./node_modules/quickselect/index.js":
/***/ (function(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": function() { return /* binding */ quickselect; }
/* harmony export */ });

/**
 * Rearranges items so that all items in the [left, k] are the smallest.
 * The k-th element will have the (k - left + 1)-th smallest value in [left, right].
 *
 * @template T
 * @param {T[]} arr the array to partially sort (in place)
 * @param {number} k middle index for partial sorting (as defined above)
 * @param {number} [left=0] left index of the range to sort
 * @param {number} [right=arr.length-1] right index
 * @param {(a: T, b: T) => number} [compare = (a, b) => a - b] compare function
 */
function quickselect(arr, k, left = 0, right = arr.length - 1, compare = defaultCompare) {

    while (right > left) {
        if (right - left > 600) {
            const n = right - left + 1;
            const m = k - left + 1;
            const z = Math.log(n);
            const s = 0.5 * Math.exp(2 * z / 3);
            const sd = 0.5 * Math.sqrt(z * s * (n - s) / n) * (m - n / 2 < 0 ? -1 : 1);
            const newLeft = Math.max(left, Math.floor(k - m * s / n + sd));
            const newRight = Math.min(right, Math.floor(k + (n - m) * s / n + sd));
            quickselect(arr, k, newLeft, newRight, compare);
        }

        const t = arr[k];
        let i = left;
        /** @type {number} */
        let j = right;

        swap(arr, left, k);
        if (compare(arr[right], t) > 0) swap(arr, left, right);

        while (i < j) {
            swap(arr, i, j);
            i++;
            j--;
            while (compare(arr[i], t) < 0) i++;
            while (compare(arr[j], t) > 0) j--;
        }

        if (compare(arr[left], t) === 0) swap(arr, left, j);
        else {
            j++;
            swap(arr, j, right);
        }

        if (j <= k) left = j + 1;
        if (k <= j) right = j - 1;
    }
}

/**
 * @template T
 * @param {T[]} arr
 * @param {number} i
 * @param {number} j
 */
function swap(arr, i, j) {
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
}

/**
 * @template T
 * @param {T} a
 * @param {T} b
 * @returns {number}
 */
function defaultCompare(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
}


/***/ })

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ var __webpack_exec__ = function(moduleId) { return __webpack_require__(moduleId); }
/******/ __webpack_require__.O(0, ["bootstrap","openlayers","shared"], function() { return __webpack_exec__("./resources/js/table/gis_visualization.ts"); });
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=gis_visualization.js.map
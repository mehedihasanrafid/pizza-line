const fs=require('fs'),path=require('path'),ts=require('typescript');
const root=__dirname,src=path.join(root,'src');
const vendor=process.env.REACT_VENDOR_DIR||path.join(root,"vendor");if(!vendor)throw new Error('Set REACT_VENDOR_DIR to directory containing react.production.min.js and react-dom.production.min.js (React 16–18 UMD).');
const files=['config.ts','assets.ts','App.tsx'];
const parts=files.map(f=>{const name='./'+f.replace(/\.tsx?$/,'');let source=fs.readFileSync(path.join(src,f),'utf8');const code=ts.transpileModule(source,{compilerOptions:{target:ts.ScriptTarget.ES2019,module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.React}}).outputText;return JSON.stringify(name)+':function(require,module,exports){\n'+code+'\n}'});

const bundle=`(function(){var mods={${parts.join(',')}},cache={};function req(n){if(n==='react')return window.ReactCompat;if(cache[n])return cache[n].exports;var m={exports:{}};cache[n]=m;mods[n](req,m,m.exports);if(n==='./App')m.exports.default=ReactCompat.__wrap(m.exports.default);if(n==='./FoodArt')m.exports.FoodArt=ReactCompat.__wrap(m.exports.FoodArt);return m.exports;}var A=req('./App').default;var el=React.createElement(A);if(ReactDOM.createRoot)ReactDOM.createRoot(document.getElementById('root')).render(el);else ReactDOM.render(el,document.getElementById('root'));})();`;
const r=fs.readFileSync(path.join(vendor,'react.production.min.js'),'utf8'),d=fs.readFileSync(path.join(vendor,'react-dom.production.min.js'),'utf8');
const css=fs.readFileSync(path.join(src,'styles.css'),'utf8');
const html='<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pizza Line — Love at first slice</title><style>'+css+'</style></head><body><div id="root"></div><script>'+r+'</script><script>'+d+'</script><script>'+fs.readFileSync(path.join(root,'legacy-hooks.js'),'utf8')+'</script><script>'+bundle+'</script></body></html>';
fs.writeFileSync(path.join(root,'pizza-line-preview.html'),html);

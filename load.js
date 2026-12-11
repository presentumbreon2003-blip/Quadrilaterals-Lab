const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=function load(files){
  const ctx={console,Math,JSON,Date,setTimeout,clearTimeout,localStorage:{getItem(){return null},setItem(){}},navigator:{},location:{hash:''}};
  vm.createContext(ctx);
  const src=files.map(f=>fs.readFileSync(path.join(__dirname,'..','src',f+'.js'),'utf8')).join('\n;\n')
   +'\n;globalThis.__X={'+(process.env.EXPORTS||'')+'};';
  vm.runInContext(src,ctx,{filename:'bundle.js'});
  return ctx;
};

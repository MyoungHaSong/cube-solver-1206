let b=require('node:zlib').brotliDecompressSync(require('node:fs').readFileSync(__dirname+'/w')),n=b.readUInt32LE();Function('require','W',b.subarray(4,n+4).toString())(require,b.subarray(n+4))

const leb = require('leb128')
// <Buffer a3 e0 d4 b9 bf 86 02>

//let decoded = leb.unsigned.decode(encoded)
//console.log(decoded)
// 9019283812387

//encoded = leb.signed.encode('-9019283812387')
//console.log(encoded)
// <Buffer dd 9f ab c6 c0 f9 7d>

//decoded = leb.signed.decode(encoded)
//console.log(decoded)
// '-9019283812387'

const max_number = 300;
for (let i = 0; i < max_number; i++) {
    let encoded = leb.unsigned.encode(i)
    //console.log(encoded)
    console.log("Hello World! i=", i, encoded);
}

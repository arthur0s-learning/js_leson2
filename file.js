let number = 42;
let number2 = 42.3;
let letter = "c";
let text = "SALUT";
let check = true;
let lol24 = null;
let lol2 = [];
let lol3 = {};
console.log( number + " is of type " + typeof number);
console.log( number2 + " is of type " + typeof number2);
console.log( letter + " is of type " + typeof letter);
console.log( text + " is of type " + typeof text);
console.log( check + " is of type " + typeof check);
console.log( lol2 + " is of type " + typeof lol2);
console.log( lol3 + " is of type " + typeof lol3);
console.log( lol24 + " is of type " + typeof lol24);
let a = 5;
let b = "10";
console.log(a + b);
let e = 5;
let f = "5";
console.log(e === f);
console.log(e == f);
let g = 5;
let h = "5";
console.log(g != h);
console.log(g !== h);
let i = 5;
let j = "8";
console.log(i < j);
console.log(i > j);
let k = 5;
let l = "3";
console.log(k <= l);
console.log(k >= l);
console.log(i < j) // console.log(g !== h);
console.log(i > j) // console.log(g !== h);
console.log(k >= l) // console.log(g !== h);
console.log(k <= l) && console.log(g !== h);
console.log(i < j) && console.log(g !== h);
let age = 18;
if (age === 18) {
    console.log("a 18 ans");
} else if (age > 18) {
    console.log("a plus de 18 ans");
   }   else {
        console.log("a moins de 18 ans");
}
switch (age) {
    case 18:
        console.log("a 18 ans");
        break;
    case 19:
    case 20:
    case 21:
    case 22:
    case 23:
    case 24:
    case 25:
    case 26:
    case 27:
    case 28:
    case 29:
    case 30:
    case 31:
    case 32:
    case 33:
    case 34:
    case 35:
    case 36:
    case 37:
    case 38:
    case 39:
    case 40:
    case 41:
    case 42:
    case 43:
    case 44:
    case 45:
    case 46:
    case 47:
    case 48:
    case 49:
    case 50:
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
    case 56:
    case 57:
    case 58:
    case 59:
    case 60:
    case 61:
    case 62:
    case 63:
    case 64:
    case 65:
    case 66:
    case 67:
    case 68:
    case 69:
    case 70:
    case 71:
    case 72:
    case 73:
    case 74:
    case 75:
    case 76:
    case 77:
    case 78:
    case 79:
    case 80:
    case 81:
    case 82:
    case 83:
    case 84:
    case 85:
    case 86:
    case 87:
    case 88:
    case 89:
    case 90:
    case 91:
    case 92:
    case 93:
    case 94:
    case 95:
    case 96:
    case 97:
    case 98:
    case 99:
    case 100:
    case 101:
    case 102:
    case 103:
    case 104:
    case 105:
    case 106:
    case 107:
    case 108:
    case 109:
    case 110:
    case 111:
    case 112:
    case 113:
    case 114:
    case 115:
    case 116:
    case 117:
    case 118:
    case 119:
    case 120:
        console.log("a plus de 18 ans");
        break;
    default:
        console.log("a moins de 18 ans");
}
function uneFonction(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        console.log("Erreur : les paramètres doivent être des nombres.");
        return null;
    }
    console.log("Valeur de a : " + a);
    console.log("Valeur de b : " + b);
    return a + b
}

console.log(uneFonction("5", 10))
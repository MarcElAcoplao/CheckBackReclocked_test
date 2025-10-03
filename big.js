function addBig(a, b, c, d) { // [a, b] is the initial number and [c, d] is the added number
    let finalMantissa = 0
    let finalExponent = 0
    let finalNumber = [0, 0]
    let expoDifference = b - d
    if (expoDifference >= 10) {
        finalMantissa = a
        finalExponent = b
    } //If you tried adding e5 to e15, it will do nothing
    else if (expoDifference <= -10) { //If you tried adding e15 to e5, it would be replaced
        finalMantissa = c
        finalExponent = d
    }
    else {
        finalMantissa = a + c/(10**expoDifference)
        finalExponent = b
    }
    if (finalMantissa >= 10) {
        let offsetExponent = Math.floor(Math.log10(finalMantissa)) 
        finalExponent += offsetExponent
        finalMantissa /= 10 ** offsetExponent
    }
    finalNumber = [finalMantissa, finalExponent]
    return finalNumber
}

function multiplyBig(a, b, c, d) { //[a, b] is the initial number and [c, d] is the multiplied number
    let finalMantissa = a * c
    let finalExponent = b + d
    if (finalMantissa >= 10) {
        let offsetExponent = Math.floor(Math.log10(finalMantissa))
        finalExponent += offsetExponent
        finalMantissa /= 10 ** offsetExponent
    }
    let finalNumber = [finalMantissa, finalExponent]
    return finalNumber
}

function exponentBig(a, b, c, d) { //x^y where x = [a, b] and y = [c, d]
    let expo = (c * 10**d) * (Math.log10(a) + b) //x^y = 10^(y * logx) and log(x) = log(a) + b
    let finalExponent = Math.floor(expo)
    let finalMantissa = 10**(expo % 1) //If the expo is 32.5, the number would be 10^32 * 10^0.5, or about 3.1e32
    let finalNumber = [finalMantissa, finalExponent]
    return finalNumber
}

function displayBig(a, b) { //Basically will format [a, b] into proper number formatting
    let expoExpo = Math.floor(Math.log10(b))
    let expoMantissa = b/(10**expoExpo)
    if (b < 12) {return numberShort(a * 10**b)}
    else if (b < 10000) {return (a.toFixed(2) + "e" + wholeNumberShort(b))}
    else if (b < 10**12) {return (Math.floor(a) + "e" + wholeNumberShort(b))}
    else return (Math.floor(a) + "e" + expoMantissa.toFixed(1) + "e" + expoExpo.toFixed(0))
}

function compareBig(a, b, c, d) { //Checks if a number [a, b] is bigger than [c, d]
    if (b > d) {return true} //exponent b is bigger than exponent d, like 1e10 > 1e8
    else if (a > c && b == d) {return true} //in case of same exponent, a is bigger than c, so like 2e10 > 1.5e10
    else return false //it's false
}
function myAtoi(s) {
    s = s.trim();
    let sign = 1;
    let result = 0;

    if (s[0] === '-') {
        sign = -1;
        s = s.slice(1);
    } else if (s[0] === '+') {
        s = s.slice(1);
    }

    for (let i = 0; i < s.length; i++) {
        if (!isNaN(s[i])) {
            result = result * 10 + (s[i].charCodeAt(0) - '0'.charCodeAt(0));
            if (result > 2**31 - 1) {
                return sign === 1 ? 2**31 - 1 : -2**31;
            }
        } else {
            break;
        }
    }

    return sign * result;
}

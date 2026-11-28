function isValidBrackets(str) {
  const stack = [];
  const brackets = {
    ']' : '[',
    '}' : '{',
    ')' : '('
   }

    for(let char of str) {
        if (char in brackets ) {
            let topElement
            if (stack.length) {
                topElement = stack.pop()
            }
            if (brackets[char] !== topElement) {
                return false;
            }
        }
        else {
                stack.push(char);
           }
    }
    return stack.length === 0
}

console.log(isValidBrackets("([]){}"))
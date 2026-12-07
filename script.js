function palindrome(mystring){
    var input = mystring.replace(/[^A-Z0_9]/ig, "").toLowerCase();
    var reversedInput = input.split("").reverse().join("");
    if (input === reversedInput) {
        document.write(mystring + " is a palindrome");
    } else {
        document.write(mystring + " is not a palindrome");
    }
}
palindrome("civic")

    

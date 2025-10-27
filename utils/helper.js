export function capitalizeStr(str) {
    return str.toUpperCase()
}

export function palindrome(str) {
    const reversed = str.split("").reverse().join("")
    return str === reversed;
}

export function findLongestWord(str) {
    const words = str.split(" ");
    const longestWord = words.reduce((longest, current) => {
        return current.length > longest.length ? current : longest;
    })
    return longestWord
}


// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"
function reversed(text){
    let reversed="";
for (let i=text.length-1; i>=0; i--){
    reversed+=text[i]
}
return reversed ;
}
console.log(reversed("javascript"))







// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false
function Palindrome(str){
    let left=0;
    let right=str.length-1;
    while(left<right){
        if(str[left]!==str[right]){
            return false;
        }
        left++;
        right--;
    }
    return true;
}
console.log(Palindrome("madam"))












// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function max(arr){
    let max =arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
    return max ;
}
console.log(max([1,3,9,11,6,5]))




















// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120
function Factorial(number){
    if(number<0){
        return undefined;
    }
    if(number===0||number===1)
        return 1;
    let numberFactorial=1;
    for(let i=number;i>=1;i--){
        numberFactorial=numberFactorial*i;
    } 
    return numberFactorial;
}
console.log(Factorial(5)) 




















// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function Prime(number){
    if(number<=1){
        return false;
    }
    if (number===2){
        return true;
    }
    for(let i=2;i<=Math.sqrt(number);i++){
        if(number%i===0){
            return false;
        }
        return true ;
    }
}
console.log(Prime(11))
console.log(Prime(10))









// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]
function Remove(arr){
    if(arr.length===0){
        return [];
    }
    let newarr=[];
    let newarrindex =0;
    for (let i=0;i<arr.length;i++)
    {
        if(arr[i]!==arr[i+1])
        {
            newarr[newarrindex]=arr[i];
            newarrindex++;
        }
    }
    return newarr;
}
console.log(Remove([1,2,2,2,2,3,4,4,5,5,6,7]))




















// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55
function MissingNumber(arr){
    let counter=1;
    for(let i=0;i<50;i++){
        if(arr[i]!==counter){
            return counter;
        }
        counter++;
    }
    for(let i=50;i<arr.length;i++){
        if(arr[i]!==counter){
            return counter;
        }
        counter++;
    }
}
console.log(MissingNumber([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25, 26, 27, 28, 29, 30,
    31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
    41, 42, 43, 44, 45, 46, 47, 48, 49, 50,
    51, 52, 53, 54, 56, 57, 58, 59, 60,
    61, 62, 63, 64, 65, 66, 67, 68, 69, 70,
    71, 72, 73, 74, 75, 76, 77, 78, 79, 80,
    81, 82, 83, 84, 85, 86, 87, 88, 89, 90,
    91, 92, 93, 94, 95, 96, 97, 98, 99, 100
]))





















// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"
function capitalizeWords(text) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (i === 0 || text[i - 1] === " ") {
            if (char >= "a" && char <= "z") {
                char = String.fromCharCode(char.charCodeAt(0) - 32);
            }
        }
        result += char;
    }

    return result;
}

console.log(capitalizeWords("hello world from javascript"));




















// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false
function Anagram(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let letterCounts = [];
    for (let i = 0; i < 26; i++) {
        letterCounts[i] = 0;
    }
    for (let i = 0; i < str1.length; i++) {
        let index1 = str1.charCodeAt(i) - 97;
        letterCounts[index1]++;
        let index2 = str2.charCodeAt(i) - 97;
        letterCounts[index2]--;
    }
    for (let i = 0; i < 26; i++) {
        if (letterCounts[i] !== 0) {
            return false;
        }
    }

    return true;
}

console.log(Anagram("listen", "silent"));
console.log(Anagram("hello", "world"));   




















// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]
function Chunk(arr,size){
    let newarr=[];
    let newindex=0;
    for (let i=0;i<arr.length;i++){
        if(!newarr[newindex]){
            newarr[newindex]=[];
        }
        let currentChunk= newarr[newindex];
        currentChunk[currentChunk.length]=arr[i];
        if(currentChunk.length===size){
            newindex++;
        }
    }
    return newarr;
}
console.log(Chunk([1,2,3,4,5,1,2,3],3))




















// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]
function findPair(arr, target) {
    let seenNumbers = [];
    for (let i = 0; i < arr.length; i++) {
        let currentNum = arr[i];
        let neededNum = target - currentNum;

        if (seenNumbers[neededNum] !== undefined) {
            return [neededNum, currentNum];
        }

        seenNumbers[currentNum] = true;
    }

    return null;
}

console.log(findPair([10, 5, 2, 7, 8, 3], 10));





















// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]
function rotate(arr, n) {
    let num = arr.length;
    n = n % num; 
    
    let result = []; 
    let index = 0;   

    for (let i = n; i < num; i++) {
        result[index] = arr[i];
        index++;
    }

    for (let i = 0; i < n; i++) {
        result[index] = arr[i];
        index++;
    }

    return result;
}
console.log(rotate([1,2,3,4,5],2));





















// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function Intersection(arr1, arr2) {
    let result = [];
    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                let addicted = false;
                for (let k = 0; k < result.length; k++) {
                    if (result[k] === arr1[i]) {
                        alreadyExists = true;
                        break;
                    }
                }
                if (!addicted) {
                    result[result.length] = arr1[i];
                }
                break;
            }
        }
    }
    return result;
}
let array1 = [1, 2, 3, 4];
let array2 = [3, 4, 5, 6];
console.log(Intersection(array1, array2));




















// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }




















// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]
function flatten(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length !== undefined) {
            let sub = flatten(arr[i]);
            for (let j = 0; j < sub.length; j++) {
                result[result.length] = sub[j];
            }
        } else {
            result[result.length] = arr[i];
        }
    }

    return result;
}

let input = [1, [2, 3], [4, [5, 6]]];
console.log(flatten(input));




















// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"
function findLongestWord(sentence) {
    let longestWord = "";  
    let Word = "";  
    for (let i = 0; i < sentence.length; i++) {
        let char = sentence[i];
        if (char !== " ") {
            Word += char;
        } 
        if (char === " " || i === sentence.length - 1) {
            if (Word.length > longestWord.length) {
                longestWord = Word;
            }
            Word = "";
        }
    }
    return longestWord;
}
console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));




















// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'
function findMostFrequent(arr) {
    let mostFrequentElement = arr[0];
    let maxCount = 0;
    for (let i = 0; i < arr.length; i++) {
        let currentElement = arr[i];
        let currentCount = 0;
        for (let j = 0; j < arr.length; j++) {
            if (arr[j] === currentElement) {
                currentCount++;
            }
        }
        if (currentCount > maxCount) {
            maxCount = currentCount;
            mostFrequentElement = currentElement;
        }
    }
    return mostFrequentElement;
}
console.log(findMostFrequent([1, 2, 3, 2, 2, 4, 5, 2])); 
console.log(findMostFrequent(['a', 'b', 'c', 'a', 'b', 'a']));




















// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)




















// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)
function firstNonRepeatingChar(str) {
    for (let i = 0; i < str.length; i++) {
        let isrepeated = false;
        for (let j = 0; j < str.length; j++) {
            if (i !== j && str[i] === str[j]) {
                isrepeated = true;
                break;
            }
        }
        if (!isrepeated) {
            return str[i];
        }
    }
    return null;
}
console.log(firstNonRepeatingChar("swiss")) 
console.log(firstNonRepeatingChar("aabbcc")) 



















// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]
function Difference(arr1, arr2) {
    let result = []; 
    for (let i = 0; i < arr1.length; i++) {
        let found = false;
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = arr1[i];
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        let found = false;
        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
                break;
            }
        }
        if (!found) {
            result[result.length] = arr2[i];
        }
    }
    return result;
}
let firstArray = [1, 2, 3];
let secondArray = [3, 4, 5];

console.log(Difference(firstArray, secondArray));

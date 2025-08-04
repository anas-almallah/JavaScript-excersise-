//Q1- Swap Two Variables
let a = 5;
let b = 10;
console.log("Q1 - Before swap: a =", a, ", b =", b);
let temp = a;
a = b;
b = temp;
console.log("Q1 - After swap: a =", a, ", b =", b);

//------------------------------------------------------------------------------------------------------------------------
//Q2- Check if a Number is Odd or Even
function assignSection(ticketNumber) {
    if (ticketNumber % 2 === 0) {
        return "Section A";
    } else {
        return "Section B";
    }
}
console.log("Q2 - Ticket 3 assigned to:", assignSection(3));

//------------------------------------------------------------------------------------------------------------------------
//Q3- Factorial of a Number
function factorial(num) {
    if (num === 0 || num === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= num; i++) {
        result *= i;
    }
    return result;
}
console.log("Q3 - Factorial of 5:", factorial(5));

//------------------------------------------------------------------------------------------------------------------------
//Q4- Palindrome Check
function isPalindrome(str) {
    const cleaned = str.replace(/[^A-Za-z0-9]/g, '').toLowerCase();
    const reversed = cleaned.split('').reverse().join('');
    return cleaned === reversed;
}
console.log("Q4 - 'Racecar' is palindrome?", isPalindrome("Racecar"));

//------------------------------------------------------------------------------------------------------------------------
//Q5- Find the Largest of Three Numbers
function findLargest(num1, num2, num3) {
    if (num1 >= num2 && num1 >= num3) {
        return num1;
    } else if (num2 >= num1 && num2 >= num3) {
        return num2;
    } else {
        return num3;
    }
}
console.log("Q5 - Largest of (3, 7, 5):", findLargest(3, 7, 5));

//------------------------------------------------------------------------------------------------------------------------
//Q6- Fibonacci Sequence
function fibonacci(n) {
    if (n <= 1) {
        return n;
    }
    let prev = 0, curr = 1;
    for (let i = 2; i <= n; i++) {
        let next = prev + curr;
        prev = curr;
        curr = next;
    }
    return curr;
}
console.log("Q6 - 7th Fibonacci number:", fibonacci(7));

//------------------------------------------------------------------------------------------------------------------------
//Q7- Sum of Digits
function sumOfDigits(num) {
  const str = Math.abs(num).toString();
  let sum = 0;
  for (let char of str) {
    sum += parseInt(char, 10);
  }
  return sum;
}
console.log("Q7 - Sum of digits in 12345:", sumOfDigits(12345));

//------------------------------------------------------------------------------------------------------------------------
//Q8- Check Prime Number
function isPrime(num) {
  if (num <= 1) return false; 
  if (num === 2) return true; 
  if (num % 2 === 0) return false; 
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}
console.log("Q8 - Is 17 prime?", isPrime(17));

//------------------------------------------------------------------------------------------------------------------------
//Q9- Reverse a String
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log("Q9 - Reverse of 'hello':", reverseString("hello"));

//------------------------------------------------------------------------------------------------------------------------
//Q10- Find the Factorial of a Number Using a Loop
function factorialWithCheck(num) {
  if (num < 0) {
    return "Factorial is not defined for negative numbers.";
  }
  let result = 1;
  for (let i = 2; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log("Q10 - Factorial of 6:", factorialWithCheck(6));
//------------------------------------------------------------------------------------------------------------------------
//Q11- Find the GCD of Two Numbers
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    let temp = b;
    b = a % b;
    a = temp;
  }
  return a;
}
console.log("Q11 - GCD of 48 and 18:", gcd(48, 18));

//------------------------------------------------------------------------------------------------------------------------
//Q12- Check if a Number is Perfect
function isPerfectNumber(num) {
  if (num <= 1) return false; 
  let sum = 0;
  for (let i = 1; i <= num / 2; i++) {
    if (num % i === 0) {
      sum += i;
    }
  }
  return sum === num;
}
console.log("Q12 - Is 28 a perfect number?", isPerfectNumber(28));

//------------------------------------------------------------------------------------------------------------------------
//Q13- Find the LCM of Two Numbers
function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}
console.log("Q13 - LCM of 12 and 18:", lcm(12, 18));

//------------------------------------------------------------------------------------------------------------------------
//Q14- Remove Duplicates from an Array
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
const contacts = ["+1234567890","+1987654321","+1234567890", "+1122334455","+1987654321" ];
const uniqueContacts = removeDuplicates(contacts);
console.log("Q14 - Unique contacts:", uniqueContacts);

//------------------------------------------------------------------------------------------------------------------------
//Q15- Sum of Elements in an Array
function sumArray(arr) {
  return arr.reduce((accumulator, current) => accumulator + current, 0);
}
console.log("Q15 - Sum of [1, 2, 3, 4, 5]:", sumArray([1, 2, 3, 4, 5]));

//------------------------------------------------------------------------------------------------------------------------
//Q16- Find the Maximum Number in an Array
function findMax(arr) {
  if (arr.length === 0) {
    throw new Error("Array is empty");
  }
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log("Q16 - Max in [10, 5, 8, 20]:", findMax([10, 5, 8, 20]));

//------------------------------------------------------------------------------------------------------------------------
//Q17- Find the Minimum Number in an Array
function findMin(arr) {
  if (arr.length === 0) {
    throw new Error("Array is empty");
  }
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  return min;
}
console.log("Q17 - Min in [10, 5, 8, 20]:", findMin([10, 5, 8, 20]));

//------------------------------------------------------------------------------------------------------------------------
//Q18- Find the Common Elements Between Two Arrays
function findCommonElements(arr1, arr2) {
  const set2 = new Set(arr2);
  return arr1.filter(element => set2.has(element));
}
console.log("Q18 - Common elements between [1, 2, 3] and [2, 3, 4]:", findCommonElements([1, 2, 3], [2, 3, 4]));

//------------------------------------------------------------------------------------------------------------------------
//Q19- Count the Occurrences of a Value in an Array
function countOccurrences(arr, value) {
  return arr.reduce((count, current) => (current === value ? count + 1 : count), 0);
}
console.log("Q19 - Occurrences of 2 in [1, 2, 2, 3, 2]:", countOccurrences([1, 2, 2, 3, 2], 2));
//------------------------------------------------------------------------------------------------------------------------
//Q20- Find the Index of an Element in an Array
function findIndex(arr, element) {
  return arr.indexOf(element);
}
console.log("Q20 - Index of 'apple' in ['banana', 'apple', 'orange']:", findIndex(['banana', 'apple', 'orange'], 'apple'));
//------------------------------------------------------------------------------------------------------------------------
//Q21- Sort an Array in Ascending Order
let numbers = [5, 2, 9, 1, 5, 6];

numbers.sort(function(a, b) {
  return a - b;
});
console.log("Q21- Sort an Array in Ascending Order:",numbers);
//------------------------------------------------------------------------------------------------------------------------
//Q22- Convert a String to an Array
let str = "Convert a string to an array";
let arr = str.split(' ');
console.log(arr);
//------------------------------------------------------------------------------------------------------------------------
//Q23- Join an Array into a String
let fruits = ['apple', 'banana', 'cherry'];
let result = fruits.join();
console.log("Q22- Convert a String to an Array:", result);
//------------------------------------------------------------------------------------------------------------------------
//Q24- Find the Length of a String
let text = "Hello, world!";
let length = text.length;
console.log("Q24- Find the Length of a String:", length);
//------------------------------------------------------------------------------------------------------------------------
//Q25- Convert a String to Uppercase
let text_ = "hello world";
let upperText = text.toUpperCase();
console.log("Q25- Convert a String to Uppercase:",upperText);
//------------------------------------------------------------------------------------------------------------------------
//Q26- Convert a String to Lowercase
let text_Lower = "HELLO WORLD";
let lowerText = text.toLowerCase();
console.log("Q26- Convert a String to Lowercase", lowerText);
//------------------------------------------------------------------------------------------------------------------------
//Q27- Check if a String Contains a Substring
let text_Substring = "JavaScript is awesome!";
let hasWord = text.includes("awesome");
console.log("Q27- Check if a String Contains a Substring", hasWord); 
//------------------------------------------------------------------------------------------------------------------------
//Q28- Remove Whitespace from a String
let str_String = "  Hello World!  ";
let trimmed = str.trim();
console.log("Q28- Remove Whitespace from a String", trimmed); 
//------------------------------------------------------------------------------------------------------------------------
//Q29- Get the Character at a Specific Index in a String
let text_Specific = "JavaScript";
let char = text.charAt(4);
console.log("Q29- Get the Character at a Specific Index in a String", char);
//------------------------------------------------------------------------------------------------------------------------
//Q30- Check if a String Starts with a Specific Substring
let String_Starts = "JavaScript is fun!";
let result_Start = text.startsWith("Java");
console.log("Q30- Check if a String Starts with a Specific Substring", result_Start);
//------------------------------------------------------------------------------------------------------------------------
//Q31- Check if a String Ends with a Specific Substring
let String_Ends = "Hello, world!";
let result_Ends = text.endsWith("world!");
console.log("Q31- Check if a String Ends with a Specific Substring", result_Ends);
//------------------------------------------------------------------------------------------------------------------------
//Q32- Extract a Substring from a String
let text_Extract = "JavaScript";
let sub = text.substring(4, 10);
console.log("Q32- Extract a Substring from a String", sub); 
//------------------------------------------------------------------------------------------------------------------------

//------------------------------------------------------------------------------------------------------------------------
//Q34- Random Number Between Two Values
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Q34- Random Number Between Two Values", getRandomNumber(5, 15));
//------------------------------------------------------------------------------------------------------------------------
//Q35- Convert a Number to a String
function numberToString(num) {
    return num.toString(); 
}
const randomNum = getRandomNumber(5, 15); 
const numString = numberToString(randomNum);
console.log("Q35- Convert a Number to a String", numString);
//------------------------------------------------------------------------------------------------------------------------
//Q36- Convert a String to a Number
let str_ToNumber = "123";
let num = Number(str);
console.log("Q36- Convert a String to a Number", num); 
//------------------------------------------------------------------------------------------------------------------------
//Q37- Get the Current Date and Time
let now = new Date();
console.log("Q37- Get the Current Date and Time", now);
//------------------------------------------------------------------------------------------------------------------------
//Q38- Get the Day of the Week
let today = new Date();
let dayIndex = today.getDay();
console.log("Q38- Get the Day of the Week:", dayIndex);
//------------------------------------------------------------------------------------------------------------------------
//Q39- Check if an Array Contains a Specific Element
let Specific_Element = ['apple', 'banana', 'orange'];
console.log("Q39- Check if an Array Contains a Specific Element:", Specific_Element.includes('banana')); 
//------------------------------------------------------------------------------------------------------------------------
//Q40- Find the Length of an Array
  let Length_Array = ['apple', 'banana', 'orange'];
console.log("Q40- Find the Length of an Array:", Length_Array.length);
//------------------------------------------------------------------------------------------------------------------------


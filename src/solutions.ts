//problem -01
function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}




//problem -02
function reverseString(str: string): string {
  return str.split("").reverse().join("");
}





//problem -03
function checkType(input: string | number): string {
  if (typeof input === "string") {
    return "String";
  } else {
  
    return "Number";
  }
}
   

// problem -04
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}





//problem -05
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}


function toggleReadStatus(book: Book) {
  return {
    ...book,
    isRead: true
  };
}




//problem -06
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}



//problem -07

function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((value) => arr2.includes(value));
}



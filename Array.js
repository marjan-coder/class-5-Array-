//Assignment 1: Array থেকে নির্দিষ্ট Item বের করা একটি array থাকবে:

const furit = ["apple", "banana", "mango", "orange", "grape"];

//"banana" কে console এ print করো
console.log(furit[1]);


//Assignment 2: Array Item Update একটি array দেওয়া আছে:

const colors = ["red", "green", "blue"];

//"green" কে "yellow" দিয়ে update করো
colors[1] = "yellow";

//পুরো array console এ print করো
console.log(colors);


//Assignment 3: indexOf ব্যবহার একটি array দেওয়া আছে:

const cities = ["Dhaka", "Chittagong", "Sylhet", "Rajshahi"];

//"Sylhet" এর index বের করো
const indexOfSylhet = cities.indexOf("Sylhet")
console.log(indexOfSylhet)

//"Khulna" এর index বের করলে কী আসে তা console এ দেখাও
const indexOfKulna = cities.indexOf("Kulna")
console.log(indexOfKulna)


//Assignment 4: pop এবং shift ব্যবহার একটি array দেওয়া আছে:

const numbers = [10, 20, 30, 40, 50];

//pop() ব্যবহার করে শেষ item remove করো
numbers.pop()
console.log(numbers)

//shift() ব্যবহার করে প্রথম item remove করো
numbers.shift()
console.log(numbers)


//Array এর প্রথম ও শেষের আইটেম কেটে বাদ দিয়ে Array এর মধ্যে বাকি আইটেমগুলা  console এ print করো
console.log(numbers)


//Assignment 5: includes এবং concat ব্যবহার দুটি array দেওয়া আছে:
const frontend = ["HTML", "CSS", "JavaScript"];
const backend = ["Node", "Express"];

// 1. Check করা frontend এ "JavaScript" আছে কিনা
if (frontend.includes("JavaScript")){
   console.log(true)
}else{
    console.log(false)
}

// 2. frontend এবং backend join করে নতুন array বানানো
const fullStack = frontend.concat(backend);
console.log(fullStack);

// let CAR ={
//             brand: "toyoto",
//             model: "corolla",
//             year:  2020
//         };
//        console.log(CAR)

    //    function product( productname, price, instoc){
    //     this.productname= productname,
    //     this.price= price,
    //     this.instoc=   instoc
    //    }
    //    product1 =new product("laptop", 1200 ,"true") 
    //    console.log(product1) 
    //     product2 = new product("laptop", 200 ,"true") 
    //    console.log(product2) 
    //     product3 = new product("laptop", 100 ,"true") 
    //    console.log(product3) 

    //    function book(title, auther, pages){
    //     this.title=title
    //     this.auther=oi
    //    }
       class bankacount{
        constructor (acountnumber, ownername,balance){
        this.acountnumber= acountnumber,
        this.ownername= ownername;
        this.balancec=   balance
       }

    }
      //  bankacount1 =new bankacount(123, "maryan" ,"100") 
      //  console.log(bankacount1) 
      //  bankacount2 =new bankacount(1673, "sacdiyo" ,"30") 
      //  console.log(bankacount2) 
    // bankacount = new bankacount2("laptop", 200 ,"true") 
    //    console.log(product2) 
    //     bankacount = new bankacount3("laptop", 100 ,"true") 
    //    cons    ole.log(product3) 
    class Animal {
    constructor(type, color, age) {
        this.type = type;
        this.color = color;
        this.age = age;
    }
   }

   //  Animal1=new Animal("cat", "block",  "3" ) 
   // console.log(Animal1);
        
let  laptop = {
    brand: "Dell",
    ram: "8GB",
    price: 700
};


// console.log("Brand:", laptop.brand);

// laptop.ram = "16GB";

// console.log("Updated Laptop:", laptop)
let user = {
    username: "Ali2025",
    email: "ali@example.com",
    age: 22
};


// console.log("Old Email:", user.email);
// user.email = "ali.new@example.com";
// console.log(user);
let room = {
    roomNumber: 105,
    price: 50,
    type: "Single"
};


// console.log("Old Price:", room.price);

// room.price = 40;

// console.log(room);

let car = {
    brand: "Honda",
    model: "Civic",
    year: 2019
};


// car.owner = "Omar"; 
// car["last-service-date"] = "2025-01-01";

// console.log(car);
let student = {
    name: "Maryam",
    grade: "A",
    school: "Afbaro Academy"
};

// student.age = 18;
// student["favorite-subject"] = "Physics";

// console.log(student);

let item = {
    itemName: "Milk",
    price: 2,
    category: "Food"
};

// item.quantity = 30;
// item["discount-percentage"] = 10;

// console.log(item);
let menu = {
    burger: 5,
    pizza: 8,
    juice: 3
};

// for (let item in menu) {
//     console.log(item, ":", menu[item]);
// }
let city = {
    population: 500000,
    mayor: "Hassan",
    area: "200 sq km"
};

// for (let key in city) {
//     console.log(key, ":", city[key]);
// }
let schedule = {
    math: "8:00 AM",
    english: "10:00 AM",
    science: "1:00 PM"
};

// for (let subject in schedule) {
//     console.log(subject, ":", schedule[subject]);
// }


let movie = {
    title: "Inception",
    duration: "2h 30m",
    rating: 9
};

// let jsonString = JSON.stringify(movie);
// console.log(jsonString);
let jsonData = '{"name":"Sara","age":25,"country":"Kenya"}';

let obj = JSON.parse(jsonData);

// console.log(obj.name);
// console.log(obj.age);
// console.log(obj.country);
let weather = {
    temperature: 32,
    humidity: "70%",
    condition: "Sunny"
};

// let json = JSON.stringify(weather);  
// let finalObj = JSON.parse(json);      

// console.log(finalObj);
//creating object using object literal notation
let Student={
    name:"amina",
    age:20,
    course:"Data science"
} 
// console.log(Student);
//creating object using constructor function
function Employee (name, salary, role){
    this.name=name;
    this.salary=salary;
    this.role=role;
}


// emp1=new Employee("ahmed", 1200, "manager")
// console.log(emp1)
// emp2=new Employee("hassan", 1000, "hr")
// console.log(emp2)
// emp3=new Employee("ali", 800, "waiter")
// console.log(emp3)
// emp4=new Employee("hamdi", 1000, "receptionst")
// console.log(emp4)

//creating object using class 
// class Teacher{
//     constructor(name, subject , experience){
//         this.name=name;
//         this.subject=subject;
//         this.experience=experience;
//     }
// }

// teacher1= new Teacher("roble",' python', 12);
// teacher1.name="azam";
// teacher1.level="Phd";
// console.log(teacher1)
// teacher2= new Teacher("iqra",' java', 8);
// teacher2["experience"]=5
// console.log(teacher2)

class BankAccount{
    constructor(accNumber, ownerName, balance){
        this.accNumber=accNumber;
        this.ownerName=ownerName;
        this.balance=balance;
        this.withdrow=function (){
            let amount=prompt("enter the amount you want:");
            alert( (amount<this.balance)? this.balance-=amount: " haraagaaga kuguma filna ")
        }
        this.deposit=function (){
            let amount=parseInt(prompt("enter amount to deposit:"))
            this.balance+=amount
        }
    }
}

acc1=new BankAccount("AC2001", "Muse", 500);
alert(acc1.balance);
acc1.deposit();
alert(acc1.balance);
acc1.withdrow()
alert(acc1.balance)






    



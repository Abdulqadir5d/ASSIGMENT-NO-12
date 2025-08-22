// function sayName(num1 ,num2) {
// console.log(num1+num2);
// this

// }

// sayName(3,null)

// 
// BankAccount
class BankAccount1 {
  constructor(owner, balance = 0) {
    this.owner = owner;
    this.balance = balance;

  }
  deposit1(amount) {
    this.balance += amount;
    console.log(`Dposited ${amount}. NEW BALANCE: ${this.balance}`);
  }
  withdraw1(amount) {
    if (amount > this.balance) {
      console.log("Insuficient Funds!");
    }
    else{this.balance -= amount;
    console.log(`withdraw ${amount}.New balance: ${this.balance}`)
  }
  }
checkBalance1(){
  console.log(`Balance ${this.balance}`);
  return this.balance;
}

}
const account1 = new BankAccount1("asad",5000);
account1.deposit1(300);
account1.withdraw1(500);
account1.checkBalance1();

// console.log("!!!!!!!!!!!!!!!!!!---------!!!!!!!!!!!")
class BankAccount {
  constructor(owner, balance = 0) {
    this.owner = owner;
    this.balance = balance;
  }

  deposit(amount) {
    this.balance += amount;
    console.log(`Deposited ${amount}. New balance: ${this.balance}`);
  }

  withdraw(amount) {
    if (amount > this.balance) {
      console.log("Insufficient funds!");
    } else {
      this.balance -= amount;
      console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
    }
  }

  checkBalance() {
    console.log(`Balance: ${this.balance}`);
    return this.balance;
  }
}


const account = new BankAccount("Ali", 500);
account.deposit(200);
account.withdraw(100);
account.checkBalance();





// console.log("!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!")

// to do list

class TodoList {
  constructor() {
    this.tasks = [];
  }

  addTask(task) {
    this.tasks.push(task);
    console.log(`Added task: ${task}`);
  }

  removeTask(task) {
    const index = this.tasks.indexOf(task);
    if (index !== -1) {
      this.tasks.splice(index, 1);
      console.log(`Removed task: ${task}`);
    } else {
      console.log("Task not found!");
    }
  }

  listTasks() {
    if (this.tasks.length === 0) {
      console.log("No tasks available.");
    } else {
      console.log("Tasks:");
      this.tasks.forEach((task, i) => {
        console.log(`${i + 1}. ${task}`);
      });
    }
  }
}


const tod = new TodoList();
tod.addTask("Finish homework");
tod.addTask("Go shopping");
tod.listTasks();
tod.removeTask("Go shopping");
tod.listTasks();



// console.log("!!!!!!!!!!!!!!!!!!!!!!")

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    console.log(`My name is ${this.name}, I am ${this.age} years old.`);
  }
}

class Student extends Person {
  constructor(name, age, studentId) {
    super(name, age);
    this.studentId = studentId;
  }

  introduce() {
    super.introduce();
    console.log(`I am a student with ID: ${this.studentId}`);
  }
}

class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  introduce() {
    super.introduce();
    console.log(`I teach ${this.subject}.`);
  }
}


const student = new Student("Ayesha", 20, "S123");
const teacher = new Teacher("Mr. Khan", 40, "Mathematics");

student.introduce();
teacher.introduce();


// account.checkBalance();
// account1.checkBalance1();
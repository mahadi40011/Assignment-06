#### 1) What is the difference between var, let, and const?

#### Answer: The difference between var, let, and const is-

- **var:** Function scoped, Can be **Reassign** and **Redeclare**.
- **let:** Block scoped, Can be **Reassign** but can't **Redeclare**.
- **const:** Block scoped, Can't be **Reassign** and **Redeclare**.

---

#### 2) What is the difference between map(), forEach(), and filter()?

#### Answer: The difference between map(), forEach(), and filter() is-

- **map():** Transforms element of the Array and return a new Array.
- **forEach():** Just iterates but nothing Return.
- **filter():** Filters elements by condition and return a new Array.

---

#### 3) What are arrow functions in ES6?

#### Answer: The arrow function in ES6 is-

- Arrow functions are shorter.
- No need to write the function keyword.
- If single-line expression, it automatically returns the result. But With `{}`, must use return.

---

#### 4) How does destructuring assignment work in ES6?

#### Answer: ES6 destructuring is a shortest way to separate value from arrays or objects variables.

- **Array destructuring**

```javascript
const numbers = [10, 20, 30];
const [x, y, z] = numbers;
console.log(x, y, z);
```

- **Object destructuring**

```javascript
const person = {
  name: "Mehedi",
  age: 20,
  city: "Sylhet",
};
const { name, age, city } = person;
console.log(name, age, city);
```

---

#### 5) Explain template literals in ES6. How are they different from string concatenation?

#### Answer: Template literals are a feature of ES6 that allow to create strings and embed variables or expressions.

#### i) Template literals in ES6

- Code should be written using backticks.
- Using ${ } for concatenation.
- Even if there are many variables, it can be written very easily.
- Writing multi-line code is Easy.
- don't have to use anything for new lines.

#### ii) String concatenation

- Code should be written using single or double quotes.
- Using + for concatenation.
- If have many variables makes the code long and It's difficult to write.
- Writing multi-line code is a bit complicated.
- \n is used to write new-line code.

---

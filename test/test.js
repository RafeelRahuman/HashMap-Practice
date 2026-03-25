import HashMap from "../src/hashmap.js";

const test = new HashMap();
test.set('apple','red');
test.set('banana','yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');


console.log("Length :",test.length());

test.set('apple','green');


console.log("Updated Overwrite Apple is now :",test.get('apple'));

test.set('moon', 'silver');
console.log("After resize length:", test.length());

console.log("Keys:", test.keys());
console.log("Values:", test.value());
console.log("Entries:", test.entries());

console.log("Has banana:", test.has('banana'));

console.log("Remove dog:", test.remove('dog'));
console.log("Has dog:", test.has('dog'));
test.clear();

console.log("After clear length:", test.length());

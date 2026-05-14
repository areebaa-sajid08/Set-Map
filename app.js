let userData = new Set([1,1,1,1,1,1,1,3,23,55,6,21343,66,3,11,56, "areeba sajid" ,"areeba sajid", true, true, false, true, false]);
let arr = [1,1,1,1,1,1,1,3,23,55,6,21343,66,3,11,56, "areeba sajid" ,"areeba sajid", true, true, false, true, false];
userData.add('areeba')
userData.delete(21343)
userData.clear()
console.log(userData);




console.log(userData);
console.log(arr);
userData.forEach(items => {
    console.log(items*2);
    
})
console.log(arr[2]);


for (x of userData){
    console.log(x);
    
}

let newArray = [1,1,1,11,1,1,1,1,1,1,1,4,"y5",66,78,4, 'wr4t',5,56,4,5,7,5,5,45,"3e"];
console.log(newArray);

newArray = new Set(newArray);
console.log(newArray);

let mySet = new Set([1,1,1,1,11,1,1,11,1,1,1,11,1,1,1,11,'sdsd']);
console.log(mySet);

mySet = [...mySet];
console.log(mySet);


let myMap = new Map([
    ['userName' , 'areeba sajid'],
    [10 , 'this is number'],
    [true, 'this is boolean']
])

myMap.set('herName' , 'soha')

myMap.get(true)
console.log(myMap.get(true));
for ([k,v] of myMap) {
    console.log(k,v);
    
}

console.log(typeof myMap);

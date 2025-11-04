let user = {name: "Ann", age: 25, gender: "female",
     qualification: "graduate", staus: "single"};
     for (let key in user) {
         console.log(key, ":", user[key]);
     }
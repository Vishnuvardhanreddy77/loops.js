
n = 5

for(let i=1; i<= n; i++){
    let pattern =""

  for (let j=1; j<=n; j++)
    {
        pattern += "*";
  }
console.log(pattern);
}

row = 5

for(let i=1; i<=row; i++){
    pattern =""

    for(let j=1; j<=i; j++)
    {
        pattern += "*"
    }
console.log(pattern);
}


rows = 6

for(let i=rows; i>=1; i--){
    pattern =""

    for(let j=1; j<=i; j++)
    {
        pattern += "#"
    }
console.log(pattern);
}
 let multi=[[[]]]
        let multiArray=[
        [0,1,2,3],
        [1,0,1,2],
        [2,1,0,1],
    ]
    console.log(multiArray);

      
        let fruit=["banana","apple","mango","strawberry","orange"]
        alert(
            " banana \n apple \n mango \n strawberry \n orange"+
            "\n \n Element at index 0 is "+ fruit[0]+
           " \n Element at index 1 is "+ fruit[1] +
           " \n Element at index 2 is "+ fruit[2] +
           " \n Element at index 3 is "+ fruit[3] +
           " \n Element at index 4 is "+ fruit[4] 
        )
        let tableNumber=+prompt("Which number's table would you like to see?")
        let tableLength=+prompt("What length of table would you like to have?")
        let table="Multiplication table of "+ tableNumber + " till "+tableLength+":\n\n"
        for(let i=1 ; i<=tableLength ; i++ ){
          table+=tableNumber + " x " + i + " = " + (tableNumber*i) + "\n"
        }
        alert(table)
       // console.log(told[0]);
        let told=["This is simple counting till 10"]
        console.log(told[0]);
        for(var i=1 ; i<=10 ; ++i){           
            console.log(i);
        }
        let tell=["This is reverse counting till 10"]
        console.log(tell[0]);
         for(var i=10 ; i>=1 ; --i){           
            console.log(i);
        }
        let tel=["These are the even numbers less than 10"]
        console.log(tel[0]);
        for(let i=1 ; i<=10 ; ++i){
            if(i % 2 ===0)
            console.log(i);
        }
        let tol=["These are the odd numbers less than 10"]
        console.log(tol[0]);
        for(let i=1 ; i<=10 ; ++i){
            if(i % 2 !==0)
            console.log(i);
        }
        let bakery=alert("Hello Everybody!!! Your most welcome to The Velvet Crumb Bakery.")
        let menu=["cake" , "fruit cake" , "pastry" , "brownie" , "biscuits" , "chips" , "savouries" , "cookies" , "patties" , "apple pie" , "sundae"]
        let ask=prompt("Let me take your order.What would you like to order from our bakery?(Please enter the name of the item in lower case)")
        if(menu.includes(ask)){
            alert("We have your item in our menu.You will get it in a moment")
        }else{alert("Sorry. We don't have this item in our bakery")}
        
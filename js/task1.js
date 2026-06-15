function getNowDate(){
    const now = new Date();

    const day = now.getDate()
    const month = now.getMonth() + 1;
    const year = now.getFullYear()

    console.log(`${day}.${month}.${year}`) 
    
}


 function getSum(){
    console.log(5 + 7)
}


setTimeout(getSum, 0)
getNowDate()

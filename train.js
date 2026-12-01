console.log("Jack Ma maslahatlari!");

const list =[
    "yaxshi talaba bo'ling", //0-20
    "to'g'ri boshliq tanlang va ko'proq hato qilin", //20-30
    "o'zingizni ishingizni boshlang", //30-40
    "Siz kuchli bolgan narsalarni qiling", // 40-50
    "yoshlarga investitsiya qiling", //50-60
    "endi dam oling, foydasi yo'q", // 60+
];

function maslahatBering(age, callback){
    if(typeof age !== 'number') callback('Insert a number', null)
    else if( age <= 20) callback(null, list[0]);
    else if( age >= 20 && age <= 30 ) callback(null, list[1]);
    else if( age >= 30 && age <= 40 ) callback(null, list[2]);
    else if( age >= 40 && age <= 50 ) callback(null, list[3]);
    else if( age >= 50 && age <= 60 ) callback(null, list[4]);
    else{
        setTimeout(() =>{
            callback(null, list[5])
        }, 5000);
    }
}
console.log('one');

maslahatBering(65, (err, data) =>{
    if(err) console.log("Error:", err );
    else {
        console.log("Javob:", data );
    }
})

console.log('two');

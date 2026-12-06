
/*
TASK B: 

Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

*/


let number = 0;
function countDigits(word){
  const nums = ["0","1",'2','3','4','5','6','7','8','9'];
  for(let n of nums){
    for(let i = 0; i < word.length; i++){
      if(word[i] === nums[n]){ 
        number++;
      }
        // console.log(word[i] === nums[n])
    }  
  }
    return number;    
}

  const insertWord = "520a7ec1ee58515f057a6fc6ce4810f6b05881a1";

const reslt = countDigits(insertWord); 
console.log(reslt);



/*
TASK A

Harf sifatida kiritilgan birinchi parametr, 
kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
Funktsiya tuzing

Masalan: countLetter("e", "engineer")
'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
3 sonini qaytaradi
*/
// let number = 0;
// function findTheLetter(xarif,soz){
//     for(let i = 0; i < soz.length; i++){
//         if(soz[i] === xarif){
//             console.log(soz[i])
//             number++;
//         }
//     }
//     return number;
// }

// const insertLetter = "a";
// const insertWord = "Assalom alekum Justin. Vazifa bajarildi!";

// const reslt = findTheLetter(insertLetter, insertWord);

// console.log(`${insertWord} so'zini ichida ${insertLetter} harifi ${reslt}ta`)













// console.log("Jack Ma maslahatlari!");

// const list =[
//     "yaxshi talaba bo'ling", //0-20
//     "to'g'ri boshliq tanlang va ko'proq hato qilin", //20-30
//     "o'zingizni ishingizni boshlang", //30-40
//     "Siz kuchli bolgan narsalarni qiling", // 40-50
//     "yoshlarga investitsiya qiling", //50-60
//     "endi dam oling, foydasi yo'q", // 60+
// ];

// async function maslahatBering(age){
//     if(typeof age !== 'number') throw new Error('Insert a number')
//     else if( age <= 20) return list[0];
//     else if( age >= 20 && age <= 30 ) return list[1];
//     else if( age >= 30 && age <= 40 ) return list[2];
//     else if( age >= 40 && age <= 50 ) return list[3];
//     else if( age >= 50 && age <= 60 ) return list[4];
//     else{
//         return list[5]
//     }
// }

//Async function with Promise. core packagelar asyc func larda faqat promise yordamida ishlaydi
// async function maslahatBering(age){
//     if(typeof age !== 'number') throw new Error('Insert a number')
//     else if( age <= 20) return list[0];
//     else if( age >= 20 && age <= 30 ) return list[1];
//     else if( age >= 30 && age <= 40 ) return list[2];
//     else if( age >= 40 && age <= 50 ) return list[3];
//     else if( age >= 50 && age <= 60 ) return list[4];
//     else{
//         return new Promise((resolve, reject) =>{
//             setTimeout(() =>{
//                 resolve(list[5])
//             },5000);
//         })
//     }
// }

// then/catch
// console.log(1)
// maslahatBering(6)
// .then((data) =>{
//     console.log("Javob:", data)
// })
// .catch((err) =>{
//     console.log(err)
// });
// console.log(2)

// async function run(){
//     let javob = await maslahatBering(20);
//     console.log(javob);
//     javob = await maslahatBering(70);
//     console.log(javob);
//     javob = await maslahatBering(55);
//     console.log(javob);
// }

// run();

//callback
// function maslahatBering(age, callback){
//     if(typeof age !== 'number') callback('Insert a number', null)
//     else if( age <= 20) callback(null, list[0]);
//     else if( age >= 20 && age <= 30 ) callback(null, list[1]);
//     else if( age >= 30 && age <= 40 ) callback(null, list[2]);
//     else if( age >= 40 && age <= 50 ) callback(null, list[3]);
//     else if( age >= 50 && age <= 60 ) callback(null, list[4]);
//     else{
//         setTimeout(() =>{
//             callback(null, list[5])
//         }, 5000);
//     }
// }
// console.log('one');

// maslahatBering(65, (err, data) =>{
//     if(err) console.log("Error:", err );
//     else {
//         console.log("Javob:", data );
//     }
// })

// console.log('two');













































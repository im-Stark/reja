/*
TASK D : 

Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;
*/

function checkContent(a, b) {
  a = a.replaceAll(" ", "").toLowerCase();
  b = b.replaceAll(" ", "").toLowerCase();

  return a.split("").sort().join("") === b.split("").sort().join("");
}

const result = checkContent("mitgroup  ", "gmtiprou");
console.log(result);

/*
MITASK-C 

Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin,
hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. 
Har bir method ishga tushgan vaqt ham log qilinsin.

MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon 
va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & 
shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!

*/

// const moment = require("moment");
// const time = moment().format("HH:mm");

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//     this.products = ["non", "lagmon", "cola"];
//   }

//   //qoldiq
//   qoldiq() {
//     console.log(
//       `Hozir ${time} da bizda ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud`,
//     );
//   }

//   //sotib olish

//   sotish(maxsulotNomi, miqdor) {
//     if (maxsulotNomi === "non" && this.non >= miqdor) {
//       this.non -= miqdor;
//       console.log(
//         `Hozir vaqt ${time}, Haridingiz uchun rahmat! Mahsulot nomi va miqdori:`,
//         maxsulotNomi,
//         miqdor,
//       );
//     } else if (maxsulotNomi === "lagmon" && this.lagmon >= miqdor) {
//       this.lagmon -= miqdor;
//       console.log(
//         `Hozir vaqt ${time}, Haridingiz uchun rahmat! Mahsulot nomi va miqdori:`,
//         maxsulotNomi,
//         miqdor,
//       );
//     } else if (maxsulotNomi === "cola" && this.cola >= miqdor) {
//       this.cola -= miqdor;
//       console.log(
//         `Hozir vaqt ${time}, Haridingiz uchun rahmat! Mahsulot nomi va miqdori:`,
//         maxsulotNomi,
//         miqdor,
//       );
//     } else {
//       console.log("Afsuski bizda bunday mahsulot mavjud emas!");
//       return;
//     }
//   }

//   qabul(maxsulotNomi, miqdor) {
//     if (maxsulotNomi === "non") {
//       this.non += miqdor;
//       console.log(
//         `Hozir vaqt ${time}, Omborga ${miqdor}ta ${maxsulotNomi} qoshildi!`,
//       );
//     } else if (maxsulotNomi === "lagmon") {
//       this.lagmon += miqdor;
//       console.log(
//         `Hozir vaqt ${time}, Omborga ${miqdor}ta ${maxsulotNomi} qoshildi!`,
//       );
//     } else if (maxsulotNomi === "cola") {
//       this.cola += miqdor;
//       console.log(
//         `Hozir vaqt ${time}, Omborga ${miqdor}ta ${maxsulotNomi} qoshildi!`,
//       );
//     } else {
//       console.log("Afsuski bizda bunday mahsulot mavjud emas!");
//       return;
//     }
//   }
// }

// const shop = new Shop(5, 5, 5);

// shop.qoldiq();
// shop.sotish("cola", 2);
// // shop.sotibOlish('lagmon', 2);
// // shop.sotibOlish('cola', 2);
// shop.qoldiq();
// shop.sotish("cola", 4);
// shop.qabul("non", 5);
// shop.sotish("non", 7);
// shop.qabul("lagmon", 10);
// shop.qoldiq();

/*
TASK B: 

Shunday function tuzing, u 1ta string parametrga ega bolsin, hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

*/

// let number = 0;
// function countDigits(word){
//   const nums = ["0","1",'2','3','4','5','6','7','8','9'];
//   for(let n of nums){
//     for(let i = 0; i < word.length; i++){
//       if(word[i] === nums[n]){
//         number++;
//       }
//         // console.log(word[i] === nums[n])
//     }
//   }
//     return number;
// }

//   const insertWord = "520a7ec1ee58515f057a6fc6ce4810f6b05881a1";

// const reslt = countDigits(insertWord);
// console.log(reslt);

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

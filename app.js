
// // ================================
// //        OSON MASALALAR (7 ta)
// // ================================

// // 1-masala
// // Berilgan arrayga bitta qiymat qoвЂshing.
// // Foydalanish: push()
// function addToEnd(arr, value) {
//     // Qani yozingchi bu qiymatni oxiriga рџ‘Ђ
// }
// ==============================================

// function addToEnd(arr, value) {
//     arr.push(value);
//     console.log(arr);
// }
// addToEnd([1, 2, 3], 4)

// ==============================================

// // 2-masala
// // Arrayning oxirgi elementini olib tashlang.
// // Foydalanish: pop()
// function removeLast(arr) {
//     // Kim oxirgi? Yozmayman, siz toping рџ‰
// }

// ============================================

// function removeLast(arr) {
//     arr.pop();
//     console.log(arr);
// }
// removeLast([1, 2, 3, 4]);

// ============================================

// // 3-masala
// // Array boshiga yangi element qoвЂshing.
// // Foydalanish: unshift()
// function addToStart(arr, value) {
//     // Boshidan boshlab yuramiz, yozingchi рџ‘Ђ
// }
// ==============================================

// function addToStart(arr, value) {
//     arr.unshift(value)
//     console.log(arr);
// }
// addToStart([1, 2, 3], 8)
// ==============================================

// // 4-masala
// // Arrayning birinchi elementini olib tashlang.
// // Foydalanish: shift()
// function removeFirst(arr) {
//     // Peshqadamni haydamoqchimisiz? Kod bilan bajaring рџ’Ё
// }
// ==============================================

// function removeFirst(arr) {
//     arr.shift()
//     console.log(arr);
// }
// removeFirst([1, 2, 3, 4, 5])

// =============================================

// // 5-masala
// // Stringdagi boвЂsh joylarni olib tashlang.
// // Foydalanish: trim()
// function cleanString(str) {
//     // Tarash-tarash, tozalab tashlang вњ‚пёЏ
// }

// ============================================

// function cleanString(str) {
//     str = str.trim();
//     console.log(str);
// }
// cleanString("     hallo world      ");

// ============================================

// // 6-masala
// // Berilgan string katta harflarga oвЂtkazilsin.
// // Foydalanish: toUpperCase()
// function shout(str) {
//     // Qichqiring! Lekin faqat kod bilan рџ™ѓ
// }

// ============================================

// function shout(str) {
//     str = str.toUpperCase()
//     console.log(str);
// }
// shout("salom")

// ============================================

// // 7-masala
// // Massivda qiymat bor-yoвЂqligini tekshiring.
// // Foydalanish: includes()
// function hasValue(arr, value) {
//     // Bor yoвЂq, tekshiring... lekin kod bilan рџ”Ќ
// }

// ============================================

// function hasValue(arr, value) {
//     return arr.includes(value)
// }
// console.log(hasValue(["salom dunyo"], "salom dunyo"));

// ============================================

// // ================================
// //     OвЂRTACHA DARAJADAGI MASALALAR (7 ta)
// // ================================

// // 8-masala
// // Berilgan soвЂz "a" harfi bilan boshlanishini tekshiring.
// // Foydalanish: startsWith()
// function startsWithA(str) {
//     // Harflarning sardori kimligini aniqlang рџ‘‘
// }

// ===========================================
// function startsWithA(str) {
//     return str.startsWith("a");
// }
// console.log(startsWithA("ssalom"));

// ===========================================

// // 9-masala
// // Berilgan array ichida "apple" borligini aniqlang.
// // Foydalanish: includes()
// function containsApple(arr) {
//     // Meva ichidan olmani toping рџЌЋ
// }

// ============================================
// function containsApple(arr) {
//     return arr.includes("apple");
// }
// console.log(containsApple("apple"));

// // 10-masala
// // Object ichidagi barcha kalitlarni arrayga aylantiring.
// // Foydalanish: Object.keys()
// function getKeys(obj) {
//     // Kalitni toping, eshikni oching! рџ—ќпёЏ
// }
// ===========================================

// const user = {
//     name: "muza",
//     age: 100
// };
// console.log(Object.keys(user));

// // 11-masala
// // Object ichidagi barcha qiymatlarni arrayga oвЂtkazing.
// // Foydalanish: Object.values()
// function getValues(obj) {
//     // Qiymat izlaymiz рџ’ё
// }
// ===========================================

// const user = {
//     name: "muza",
//     age: 100
// };
// console.log(Object.values(user));

// ===========================================

// // 12-masala
// // String ichidagi barcha boвЂsh joylarni olib tashlang.
// // Foydalanish: replaceAll(" ", "")
// function removeSpaces(str) {
//     // Joy yoвЂq, harf koвЂp! рџ”Ў
// }

// ===========================================

// function removeSpaces(str) {
//     return str.replaceAll(" ", "")
// }
// console.log(removeSpaces(" Joy yoвЂq, harf koвЂp! рџ”Ў"))

// ===========================================

// // 13-masala
// // Arrayning teskari koвЂrinishini qaytaring.
// // Foydalanish: reverse()
// function reverseArray(arr) {
//     // Orqaga buriling, orqagaaa! в†©пёЏ
// }

// ==========================================

// function reverseArray(arr) {
//     return arr.reverse();
// };
// console.log(reverseArray([1, 2, 3, 4, 5]));

// ==========================================

// // 14-masala
// // Object.entries orqali objectni key-value arrayga aylantiring.
// // Foydalanish: Object.entries()
// function objectToEntries(obj) {
//     // Har bir kalit-qiymatni juftlab oling рџ‘Ї
// }

// =========================================

// function objectToEntries(obj) {
//     return Object.entries(obj)
// }
// let user = {
//     name: "qulpiniso",
//     age: 117
// }
// console.log(objectToEntries(user));

// // ================================
// //         QIYIN MASALALAR (7 ta)
// // ================================

// // 15-masala
// // Object ichida "admin" degan key bormi?
// // Foydalanish: hasOwnProperty()
// function hasAdmin(obj) {
//     // Hali ham yashirinib yurgan adminni toping рџ”ђ
// }

// =======================================

// function hasAdmin(obj) {
//     return obj.hasOwnProperty("admin")
// }
// let user = {
//     admin: 17
// }
// console.log(hasAdmin(user));


// // 16-masala
// // Stringning oxirgi 3 ta harfini ajrating.
// // Foydalanish: slice()
// function lastThree(str) {
//     // Oxirgi uchlikni e'tiborsiz qoldirmang рџЋЇ
// }

// =============================================

// function lastThree(str) {
//     return str.slice(-3)
// }
// console.log(lastThree("Oxirgi uchlikni e'tiborsiz qoldirmang"));


// // 17-masala
// // Object.entries() + fromEntries() orqali object ichidagi "age" qiymatiga 1 qoвЂshing.
// function increaseAge(obj) {
//     // Yosh yashiringan, toping va koвЂpaytiring рџ‘¶вћ•
// }

// // 18-masala
// // Stringni ichidagi har bir boвЂshliqdan keyin vergul qoвЂshing.
// // Masalan: "salom dunyo" => "salom, dunyo"
// function addComma(str) {
//     // Gaplar orasiga chiroyli nuqta-vergullar qoвЂshamiz вњ’пёЏ
// }

// ================================================

// function addComma(str) {
//     return str.replaceAll(" ", ", ")
// }
// console.log(addComma("Gaplar orasiga chiroyli nuqta-vergullar qoвЂshamiz"));

// =================================================

// // 19-masala
// // Massivda oxirgi boвЂlib qayerda "banana" turganini toping.
// // Foydalanish: lastIndexOf()
// function lastBananaIndex(arr) {
//     // Oxirgisi qayerda? Bananalardan shubhalanamiz рџЌЊ
// }

// ==================================================

// function lastBananaIndex(arr) {
//     return arr.lastIndexOf("banan")
// }
// console.log(lastBananaIndex("tuxum", "banan", "tog'", "balon", "karam"));

// // 20-masala
// // Massivda 2-dan 5-gacha boвЂlgan elementlarni kesib oling.
// // Foydalanish: slice()
// function sliceMiddle(arr) {
//     // OвЂrtadagi boвЂlimni ajratib oling рџ“¦
// }
// ================================================

// function sliceMiddle(arr) {
//     return arr.slice(2, 5)
// }
// console.log(sliceMiddle("assalom"));

// =================================================

// // 21-masala
// // String ichida "javascript" soвЂzini "JS" bilan almashtiring.
// // Foydalanish: replaceAll()
// function shortenJS(str) {
//     // Uzun soвЂzlardan qutulamiz, qisqacha ayting рџ§
// }
// ===================================================

// function shortenJS(str) {
//     return str.replaceAll("javascript", "JS")
// }
// console.log(shortenJS("javascript"));

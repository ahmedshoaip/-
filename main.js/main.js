// itemsDropDown=document.querySelectorAll(".dropdown-item");
// console.log(itemsDropDown);

// itemsDropDown.forEach( ele=> {
//   ele.addEventListener("click",function (e) {
//     e.preventDefault();
//   })
//   let selctedValue=ele.getAttribute('data-value');
//   document.getElementById('countryDropdown').textContent=selctedValue
    
// });
// console.log();


// 1. تحديد جميع عناصر القائمة المنسدلة
// document.querySelectorAll('.dropdown-item').forEach(item => {
  
//   // 2. إضافة مستمع حدث النقر لكل عنصر
//   item.addEventListener('click', function(e) {
    
//     // 3. منع السلوك الافتراضي (منع تحميل الرابط إن وجد)
//     e.preventDefault();
    
//     // 4. الحصول على القيمة المخزنة في data-value
//     // const selectedValue = this.getAttribute('data-value');
    
//     // 5. الحصول على النص المعروض للمستخدم
//     const selectedText = this.textContent;
    
//     // 6. تحديث نص الزر الرئيسي ليعكس الاختيار
//     document.getElementById('countryDropdown').textContent = selectedText;
    
//     // 7. طباعة القيم لأغراض التصحيح
//     // console.log("القيمة المختارة:", selectedValue);
//     console.log("النص المعروض:", selectedText);
    
//     // 8. استدعاء دالة خارجية بإسم الدولة المختارة
//     // getPrayerTimes(selectedValue);
//   });
// });


let dropdownValue=document.querySelectorAll(".dropdown-item")

dropdownValue.forEach(item=>{
    item.addEventListener("click",function(e){
        e.preventDefault()

        const selectedText = this.textContent;
      document.getElementById("countryDropdown").innerHTML=selectedText
      document.getElementById("mainTitle").innerHTML=` <h1 > مواقيت الصلاة في مدن ${selectedText}</h1>`
  
    console.log("النص المعروض:", selectedText);
    getPrayerTimes(selectedText)
       
    })
}

)
// get Prayer Times
function getPrayerTimes(city) {
    axios.get(`http://api.aladhan.com/v1/hijriCalendarByCity?city=${city}&country=Egypt&month=7&year=2024`)
  .then(function (response) {
    // handle success
    console.log(response.data.data[0].timings);

    console.log(Object.keys(response.data.data[0].timings));

    let keys=Object.keys(response.data.data[0].timings)

    



    let count=Object.keys(response.data.data[0].timings).length
    let containerPrayer=document.getElementById("containerPrayer")
    for (let i=0; i<count; i++){
    for (let i=0; i<keys.length; i++){
console.log(response.data.data[0].timings[keys[i]]);

    }
          containerPrayer.innerHTML+=`
       <div class="fajer ms-2 mt-3" style="background-color: white;">
      <p class="fs-4">${response.data.data[0].timings[keys[i]]}</p>
      <p><i class="fa-solid fa-sun fs-2"></i></p>
      <p class="fs-5">${keys[i]}</p>
    </div>
      `

    }
  
    })

    
}
getPrayerTimes()
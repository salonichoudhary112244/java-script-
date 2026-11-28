
    var today = new Date();
    var hour = today.getHours();
    var minute = today.getMinutes();
    hour = (hour >= 12) ? hour - 12 : hour;    
    console.log(hour + ":" + minute);




let fetchData= async()=>{

    let url='http://localhost:3000/whatsappsend'
    
    // let res =await fetch(url)
    let res =await fetch(url ,{method:"GET"})


    let data = await res.json()
    
    console.log(data);
    
    let show = document.getElementById('datashow')
    data.map((e)=>{
        show.innerHTML+=`
          <div class="message my_msg">
                    <p>${e.name}<br><span> </span></p>
                </div>

        `
    })

    }
  

fetchData()
// :- isko body mai dal diya



//post method 
let book=()=>{
    let inpname = document.getElementById('inpmsg').value


    let url = "http://localhost:3000/whatsappsend"

    fetch(url,{
method:"POST",
headers:{
    "content-type":"application/json"
},
body:JSON.stringify(
    {
        "name":inpname,

    }
)
    })
    return false
}


//new

// let fetchData = async () => {
//     let url = 'http://localhost:3000/whatsappsend';
//     let res = await fetch(url, { method: "GET" });
//     let data = await res.json();

//     let chatbox = document.getElementById('chatbox');
//     chatbox.innerHTML = ""; // Clear old messages before loading

//     data.map((e) => {
//         chatbox.innerHTML += `
//             <div class="message my_msg">
//                 <p>${e.name}<br><span>12:15</span></p>
//             </div>
//         `;
//     });

//     chatbox.scrollTop = chatbox.scrollHeight; // auto scroll to bottom
// };



// let book = () => {
//     let inpname = document.getElementById('inpmsg').value.trim();
//     if (!inpname) {
//         alert("Type something first!");
//         return false;
//     }

//     let url = "http://localhost:3000/whatsappsend";

//     fetch(url, {
//         method: "POST",
//         headers: {
//             "content-type": "application/json"
//         },
//         body: JSON.stringify({ "name": inpname })
//     });

//     // Add the new message instantly
//     let chatbox = document.getElementById('chatbox');
//     chatbox.innerHTML += `
//         <div class="message my_msg">
//             <p>${inpname}<br><span>now</span></p>
//         </div>
//     `;

//     document.getElementById('inpmsg').value = "";
//     chatbox.scrollTop = chatbox.scrollHeight;

//     return false;
// };

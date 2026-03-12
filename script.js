const rooms = {
    room1:[],
    room2:[],
    room3:[],
    room4:[],
    room5:[],
    room6:[]
}
let totalChecked = []
// time = new Date()
function enterkeyfunction(){
    window.addEventListener('keyup',(event)=>{
        if(event.key == "Enter" || event.code == "Enter"){
            const activeElement = document.activeElement;
            if(activeElement && activeElement.classList.contains('nameadd')){
                const roomNum = [...activeElement.closest('div').classList].find(c => c.startsWith('room'));
                addname(roomNum);
            }  
        }
    })
}
function enable(roomNum){
    document.querySelector(`.${roomNum} .nameadd`).disabled = false
    document.querySelector(`.${roomNum} .add`).disabled = false
    document.querySelector(`.${roomNum} .lock`).disabled = false
}
function roomToNum(roomNum){
    return roomNum.replace("room","Room ")
}
function addname(roomNum){
    if(rooms[roomNum].length < 4){
        enable(roomNum)
        if((document.querySelector(`.${roomNum} .nameadd`)).value !== ""){
            rooms[roomNum].push(document.querySelector(`.${roomNum} .nameadd`).value + " checked in at " + new Date().toLocaleString())
            document.getElementById("totalChecked").innerHTML += "<li>" + (document.querySelector(`.${roomNum} .nameadd`)).value + " checked in at " + new Date().toLocaleString() + " | " + `${roomToNum(String(roomNum))}` + "</li>"
        }
        updatevalue(roomNum)
        document.querySelector(`.${roomNum} .nameadd`).value = ""
    }
    else{
        document.querySelector(`.${roomNum} .nameadd`).disabled = true
        document.querySelector(`.${roomNum} .add`).disabled = true
        document.querySelector(`.${roomNum} .lock`).disabled = true
        document.querySelector(`.${roomNum} .nameadd`).value = "Max capacity."
    }
}
function delname(roomNum){
    if (document.querySelector(`.${roomNum} .namedel`).value in rooms[roomNum]){
        const dropdown = document.querySelector(`.${roomNum} .namedel`);
        document.getElementById("totalExited").innerHTML += "<li>" + rooms[roomNum][dropdown.value] + " and checked out at " + new Date().toLocaleString() + " | " + `${roomToNum(String(roomNum))}` + "</li>"
        rooms[roomNum].splice(dropdown.value,1)
        document.querySelector(`.${roomNum} .nameadd`).value = ""
        enable(roomNum)
        updatevalue(roomNum)
    }
}
function updatevalue(roomNum){
        rooms[roomNum] = rooms[roomNum].filter(Boolean)
        output = document.querySelector(`.${roomNum} .output`)
        if (rooms[roomNum].length > 0){
            output.innerHTML = "<li>" + rooms[roomNum].join("</li><li>") + "</li>"
        } 
        else{
            output.innerHTML = ""
        }
        const dropdown = document.querySelector(`.${roomNum} .namedel`)
        dropdown.innerHTML = '<option value="">Select name to remove</option>'
        rooms[roomNum].forEach((person, index) => {
            const option = document.createElement("option")
            option.value = index
            option.textContent = person
            dropdown.appendChild(option)
        })
}
function lockvalue(roomNum){
    key = document.querySelector(`.${roomNum} .nameadd`).disabled 
    if(key === false || key === true){
        document.querySelector(`.${roomNum} .nameadd`).disabled = !key
        document.querySelector(`.${roomNum} .add`).disabled = !key
        document.querySelector(`.${roomNum} .namedel`).disabled = !key
        document.querySelector(`.${roomNum} .remove`).disabled = !key
    }
    key = !key
}
function wipe(roomNum){
    rooms[roomNum].forEach((person) => {
        document.getElementById("totalExited").innerHTML += "<li>" + person + " checked out at " + new Date().toLocaleString() + " | " + `${roomToNum(String(roomNum))}` + "</li>"
    })
    rooms[roomNum] = []
    document.querySelector(`.${roomNum} .output`).innerHTML = ""
    document.querySelector(`.${roomNum} .nameadd`).value = ""
    enable(roomNum)
    updatevalue(roomNum)
}
enterkeyfunction()
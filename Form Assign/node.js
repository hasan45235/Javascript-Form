var username = document.getElementById("username")
var userSpan = document.getElementById("userspan")
var grade = document.getElementById("class")
var rollNo = document.getElementById("rollno")
var data = [
    {
        "name":"hasan",
        "rollno":"1000",
        "class":"8"
    },
    {
        "name":"ali",
        "rollno":"1001",
        "class":"8"
    },
    {
        "name":"rafay",
        "rollno":"1002",
        "class":"7"
    },
    {
        "name":"hussain",
        "rollno":"1003",
        "class":"8"
    },
    {
        "name":"usman",
        "rollno":"1004",
        "class":"5"
    },
    {
        "name":"huzaifa",
        "rollno":"1005",
        "class":"7"
    },
    {
        "name":"waqar",
        "rollno":"1006",
        "class":"6"
    },
    {
        "name":"kaif",
        "rollno":"1007",
        "class":"5"
    },
    {
        "name":"arham",
        "rollno":"1008",
        "class":"9"
    },
    {
        "name":"aliyan",
        "rollno":"1009",
        "class":"8"
    },
    {
        "name":"hamza",
        "rollno":"1010",
        "class":"7"
    },
    {
        "name":"bilal",
        "rollno":"1011",
        "class":"6"
    },
    {
        "name":"taha",
        "rollno":"1012",
        "class":"5"
    },
    {
        "name":"haris",
        "rollno":"1013",
        "class":"8"
    },
    {
        "name":"ubaid",
        "rollno":"1014",
        "class":"6"
    },
]

function validname(){
    
    if(username.value.length < 3 && username.value.length != 0){ 
        userSpan.innerText = "Username must contain more than 3 Char"
        username.setAttribute("class","red")
    }    
    else if(username.value.length == 0){
        userSpan.innerText = ""
        username.setAttribute("class","black")
    }
    else{
        userSpan.innerText = ""
        username.setAttribute("class","black")
    }
    
}
function dataexist(){
    
}
function checkData(){
   var name = username.value.toLowerCase() 
   for (var i = 0; i < data.length; i++) {
    if(name == data[i].name && grade.value == data[i].class && rollNo.value == data[i].rollno){
        alert("User data exist")
        dataexist();
        return
    }else{
        alert("User data does not exist.")
        return
    }
   }
}

function valid(e){
        e.preventDefault()
    
        if(username.value == "" || grade.value == "" || rollNo.value == "" )return alert("Fill all the fields!")
    
        checkData();

}
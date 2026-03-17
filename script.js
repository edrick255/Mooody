let usuarioActual=null
let amigoActual=null

const frases={

"😂":["Me estoy muriendo de risa","Esto está buenísimo"],
"😎":["Modo jefe","Todo bajo control"],
"😡":["Ya me encabroné","Esto me hartó"],
"😴":["Modo zombie","Necesito dormir"],
"🤯":["Me explotó el cerebro","No lo vi venir"],
"💸":["Mi cartera llora","Adiós dinero"],
"🔥":["Esto está brutal","Nivel épico"],
"🤡":["La regué feo","Qué ridículo"],
"👀":["Estoy viendo todo","Algo raro pasa"],
"🥳":["Modo fiesta","Hoy se celebra"],

"🤔":["Estoy pensando","Algo no cuadra"],
"😅":["Me salvé","Eso estuvo cerca"],
"😬":["Esto se puso incómodo","Ups"],
"😏":["Algo traigo","Yo sé algo"],
"🥶":["Hace frío","Estoy congelado"],
"🥵":["Hace calor","Me derrito"],
"😤":["Estoy harto","Respira profundo"],
"😇":["Modo inocente","Yo no fui"],
"🙄":["Claro...","Ajá sí"],
"😱":["Qué demonios","No lo esperaba"],

"💀":["Estoy muerto","Eso me mató"],
"👻":["Modo fantasma","Aparecí"],
"🤖":["Modo robot","Sin emociones"],
"🐶":["Modo perro","Fiel siempre"],
"🐱":["Modo gato","Elegante flojo"],
"🦊":["Modo zorro","Astuto"],
"🐼":["Modo panda","Dormir"],
"🐸":["Modo rana","Todo chill"],
"🐵":["Modo mono","Ando loco"],
"🐔":["Modo gallo","A despertar"],

"🍕":["Hora de pizza"],
"🍔":["Hora de hamburguesa"],
"🍟":["Papitas salvadoras"],
"🍺":["Una chela"],
"☕":["Necesito café"],
"🎉":["Fiesta total"],
"⚡":["Energía pura"],
"💥":["Explosión total"],
"❤️":["Mucho amor"],
"🧠":["Piensa primero"]

}

const emojis=Object.keys(frases)



function login(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

if(!user||!pass){

alert("Escribe usuario y contraseña")
return

}

let users=JSON.parse(localStorage.getItem("users"))||[]

let existente=users.find(u=>u.user===user)

if(existente){

if(existente.pass!==pass){

alert("Contraseña incorrecta")
return

}

usuarioActual=user
abrirApp()
return

}

users.push({user:user,pass:pass})

localStorage.setItem("users",JSON.stringify(users))

usuarioActual=user
abrirApp()

}



function abrirApp(){

document.getElementById("loginScreen").classList.add("hidden")
document.getElementById("appScreen").classList.remove("hidden")

document.getElementById("perfilNombre").innerText=usuarioActual

cargarUsuarios()
cargarEmojis()

}



function cargarEmojis(){

let grid=document.getElementById("emojiGrid")

grid.innerHTML=""

emojis.forEach(e=>{

let span=document.createElement("span")

span.className="emoji"

span.innerText=e

span.onclick=()=>{

document.getElementById("emojiInput").value=e
traducir()

}

grid.appendChild(span)

})

}



function traducir(){

let emoji=document.getElementById("emojiInput").value

if(frases[emoji]){

let lista=frases[emoji]

let frase=lista[Math.floor(Math.random()*lista.length)]

document.getElementById("resultado").innerText=emoji+" "+frase

}

}



function cargarUsuarios(){

let users=JSON.parse(localStorage.getItem("users"))||[]

let lista=document.getElementById("listaUsuarios")

lista.innerHTML=""

users.forEach(u=>{

if(u.user!==usuarioActual){

let div=document.createElement("div")

div.className="usuario"

div.innerHTML=u.user+
` <button onclick="abrirChat('${u.user}')">Chat</button>`

lista.appendChild(div)

}

})

}



function buscarUsuarios(){

let filtro=document.getElementById("buscarUsuario").value.toLowerCase()

let lista=document.getElementById("listaUsuarios")

Array.from(lista.children).forEach(div=>{

div.style.display=div.innerText.toLowerCase().includes(filtro)?"flex":"none"

})

}



function abrirChat(nombre){

amigoActual=nombre

document.getElementById("chatTitulo").innerText="Chat con "+nombre

cargarMensajes()

}



function enviarMensaje(){

let texto=document.getElementById("mensaje").value

if(!texto||!amigoActual)return

let chats=JSON.parse(localStorage.getItem("chats"))||[]

chats.push({

de:usuarioActual,
para:amigoActual,
mensaje:texto

})

localStorage.setItem("chats",JSON.stringify(chats))

document.getElementById("mensaje").value=""

cargarMensajes()

}



function cargarMensajes(){

let chatBox=document.getElementById("chatBox")

chatBox.innerHTML=""

let chats=JSON.parse(localStorage.getItem("chats"))||[]

chats.forEach(m=>{

if(

(m.de===usuarioActual&&m.para===amigoActual)||
(m.de===amigoActual&&m.para===usuarioActual)

){

let div=document.createElement("div")

div.innerText=m.de+": "+m.mensaje

chatBox.appendChild(div)

}

})

}



function logout(){

location.reload()

}
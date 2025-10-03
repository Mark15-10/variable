document.getElementById("volver").addEventListener("click", function() {
    window.location.href = "./index.html";
})



const parametro = new URLSearchParams(window.location.search);

const id = parametro.get("parametro");
document.getElementById('variable').innerText = id

const url = 'http://localhost:4000/api/personasId/'+id;
console.log(url)
fetch(url)

.then(response =>{
    if(!response.ok){
        throw new Error (`Eror en la red: ${response.statusText}`);
    }
    return response.json();
})
.then(data=>{
    if(data.length > 0){
        const persona = data[0];
        const Nombre = persona.Nombre;
        const Apellido = persona.Apellido;
        const DNI = persona.DNI;
        const FechaNacimiento = persona.FechaNacimiento;    
        const Email = persona.Email
        
        document.getElementById("Apellido").value = Apellido;
        document.getElementById("Nombre").value = Nombre;
        document.getElementById("dni").value = DNI;
        document.getElementById("FechaNacimiento").value = FechaNacimiento;
        document.getElementById("email").value = Email;

    }else{
        console.log("no se encontraron los datos de la persona");
    }
}).catch(error => {
    console.error("hubio un problema con la solicitud fetch:",error);
});



let estudiantes =
    JSON.parse(localStorage.getItem("estudiantes")) || [];

// Cargar tabla al iniciar
cargarTabla();

function mostrarVentana(id){

    document.getElementById("inicio").style.display = "none";
    document.getElementById("registro").style.display = "none";
    document.getElementById("buscar").style.display = "none";
    document.getElementById("lista").style.display = "none";

    document.getElementById(id).style.display = "block";
}

function registrarEstudiante(){

    let nombre =
        document.getElementById("nombre").value.trim();

    let carnet =
        document.getElementById("carnet").value.trim();

    let anio =
        document.getElementById("anio").value;

    let carrera =
        document.getElementById("carrera").value;

    if(nombre === "" || carnet === ""){

        alert("Complete todos los campos");
        return;
    }

    let existe = estudiantes.find(
        e => e.carnet === carnet
    );

    if(existe){

        alert("El carnet ya existe");
        return;
    }

    estudiantes.push({
        nombre,
        carnet,
        anio,
        carrera
    });

    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

    cargarTabla();

    // Limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("carnet").value = "";

    alert("Estudiante registrado correctamente");

    // Ir automáticamente a la lista
    mostrarVentana("lista");
}

function cargarTabla(){

    let tabla =
        document.getElementById("tablaEstudiantes");

    if(!tabla){
        return;
    }

    tabla.innerHTML = "";

    estudiantes.forEach((e,index)=>{

        tabla.innerHTML += `
        <tr>
            <td>${e.nombre}</td>
            <td>${e.carnet}</td>
            <td>${e.anio}</td>
            <td>${e.carrera}</td>
            <td>
                <button
                    class="eliminar"
                    onclick="eliminar(${index})">
                    Eliminar
                </button>
            </td>
        </tr>
        `;
    });
}

function eliminar(index){

    let confirmar =
        confirm("¿Desea eliminar este estudiante?");

    if(confirmar){

        estudiantes.splice(index,1);

        localStorage.setItem(
            "estudiantes",
            JSON.stringify(estudiantes)
        );

        cargarTabla();
    }
}

function buscarEstudiante(){

    let dato =
        document.getElementById("datoBusqueda")
            .value
            .toLowerCase()
            .trim();

    let estudiante =
        estudiantes.find(e =>

            e.nombre.toLowerCase().includes(dato)

            ||

            e.carnet.toLowerCase().includes(dato)
        );

    let resultado =
        document.getElementById("resultadoBusqueda");

    if(estudiante){

        resultado.innerHTML = `
            <h3>Estudiante Encontrado</h3>

            <p><strong>Nombre:</strong>
            ${estudiante.nombre}</p>

            <p><strong>Carnet:</strong>
            ${estudiante.carnet}</p>

            <p><strong>Año:</strong>
            ${estudiante.anio}</p>

            <p><strong>Carrera:</strong>
            ${estudiante.carrera}</p>
        `;
    }
    else{

        resultado.innerHTML =
            "<h3>Estudiante no encontrado</h3>";
    }
}